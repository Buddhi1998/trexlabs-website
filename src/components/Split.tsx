import { Children, cloneElement, createElement, isValidElement, type ElementType, type ReactElement, type ReactNode } from "react";
import type { CSSVars } from "../lib/types";

type Props = { as?: ElementType; className?: string; children?: ReactNode } & Record<string, unknown>;

/**
 * Headline that rises in word by word when it scrolls into view.
 * Each word is masked; gradient spans stay whole. The reveal itself is started by
 * useSiteMotion, which adds `in` to every [data-split] element on screen.
 */
export function Split({ as = "h2", className, children, ...rest }: Props) {
  let i = 0;
  const word = (content: ReactNode, key: string) => (
    <span className="w" key={key}>
      <span style={{ "--i": i++ } as CSSVars}>{content}</span>
    </span>
  );
  const walk = (node: ReactNode, path: string): ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((t, k) => (!t ? null : /^\s+$/.test(t) ? t : word(t, `${path}-${k}`)));
    }
    if (isValidElement(node)) {
      const el = node as ReactElement<{ className?: string; children?: ReactNode }>;
      if (el.type === "br") return el;
      const cls = el.props.className ?? "";
      if (/\bgrad(-warm)?\b/.test(cls)) return word(el, path);
      return cloneElement(el, { key: path }, walk(el.props.children, path + "c"));
    }
    if (Array.isArray(node)) return node.map((n, k) => walk(n, `${path}.${k}`));
    return node;
  };
  const out = Children.toArray(children).map((c, k) => walk(c, String(k)));
  return createElement(as, { ...rest, className: ["split", className].filter(Boolean).join(" "), "data-split": "" }, out);
}
