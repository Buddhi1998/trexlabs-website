import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { getReply, STARTERS, type Action, type Turn } from "../lib/assistant";

const HELLO: Turn = {
  from: "bot",
  text: "Hi, I’m the Trex Labs assistant. Ask me about prices, Tourism OS, AI, salon solutions or our warranty, or get a free quote in a minute.",
};

function ActionBtn({ a, onGo }: { a: Action; onGo: () => void }) {
  if (a.to) {
    return (
      <Link className="ast-act" to={a.to} onClick={onGo}>
        {a.label}
      </Link>
    );
  }
  return (
    <a className="ast-act" href={a.href} target={a.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {a.label}
    </a>
  );
}

/** Floating site assistant: instant answers about services, prices and the warranty, with a hand-off to the team. */
export function Assistant() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([HELLO]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [turns, busy]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => input.current?.focus({ preventScroll: true }), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Lock the page behind the full-screen sheet on phones.
  useEffect(() => {
    const phone = matchMedia("(max-width: 560px)").matches;
    if (!open || !phone) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    document.documentElement.classList.toggle("ast-open", open);
  }, [open]);

  const ask = async (q: string) => {
    const msg = q.trim().slice(0, 500);
    if (!msg || busy) return;
    const next: Turn[] = [...turns, { from: "user", text: msg }];
    setTurns(next);
    setText("");
    setBusy(true);
    const [reply] = await Promise.all([getReply(msg, next), new Promise((r) => setTimeout(r, 450))]);
    setTurns((t) => [...t, { from: "bot", text: reply.text, actions: reply.actions }]);
    setBusy(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(text);
  };

  const asked = turns.some((t) => t.from === "user");
  // On small screens, close the sheet after following a link so the new page is visible.
  const onGo = () => {
    if (matchMedia("(max-width: 560px)").matches) setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className={"ast-fab" + (open ? " on" : "")}
        aria-label={open ? "Close assistant" : "Ask Trex AI"}
        aria-expanded={open}
        aria-controls="ast-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="ast-fab-ico" aria-hidden="true">
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
              <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
            </svg>
          )}
        </span>
        <span className="ast-fab-t">Ask Trex AI</span>
      </button>

      <div id="ast-panel" data-lenis-prevent="" className={"ast" + (open ? " open" : "")} role="dialog" aria-label="Trex Labs assistant" aria-modal="false" inert={!open} aria-hidden={!open}>
        <div className="ast-head">
          <span className="ast-av" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
            </svg>
          </span>
          <span className="col" style={{ gap: "2px", minWidth: 0 }}>
            <b>Trex Assistant</b>
            <span className="ast-st"><i />Instant answers · team on WhatsApp</span>
          </span>
          <button type="button" className="ast-x" aria-label="Close assistant" onClick={() => setOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="ast-log" ref={log} aria-live="polite">
          {turns.map((t, i) => (
            <div key={i} className={"ast-msg " + t.from}>
              <p>{t.text}</p>
              {t.actions && t.actions.length > 0 && (
                <div className="ast-acts">
                  {t.actions.map((a) => (
                    <ActionBtn key={a.label} a={a} onGo={onGo} />
                  ))}
                </div>
              )}
            </div>
          ))}
          {busy && (
            <div className="ast-msg bot typing" aria-label="Typing">
              <span /><span /><span />
            </div>
          )}
          {!asked && (
            <div className="ast-starters">
              {STARTERS.map((s) => (
                <button type="button" key={s} onClick={() => void ask(s)}>{s}</button>
              ))}
            </div>
          )}
        </div>
        <form className="ast-in" onSubmit={onSubmit}>
          <input
            ref={input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ask about prices, apps, AI…"
            aria-label="Your question"
            maxLength={500}
            enterKeyHint="send"
          />
          <button type="submit" aria-label="Send" disabled={!text.trim() || busy}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </form>
        <p className="ast-note">Automated answers. For anything specific, the team replies on WhatsApp.</p>
      </div>
    </>
  );
}
