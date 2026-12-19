import { Children, createElement, type ElementType, type ReactNode } from "react";

type Props = { as?: ElementType; className?: string; children?: ReactNode } & Record<string, unknown>;

/** Paragraph whose words light up one by one as you scroll past it (driven by useSiteMotion). */
export function Scrub({ as = "p", className, children, ...rest }: Props) {
  const text = Children.toArray(children).filter((c) => typeof c === "string").join(" ");
  const words = text.trim().split(/\s+/);
  const out: ReactNode[] = [];
  words.forEach((w, k) => {
    if (k) out.push(" ");
    out.push(<span className="sw" key={k}>{w}</span>);
  });
  return createElement(as, { ...rest, className: ["scrub", className].filter(Boolean).join(" ") }, out);
}
