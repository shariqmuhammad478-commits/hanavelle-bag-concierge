import { useEffect, useRef, useState } from "react";
import { Minus, Send, X } from "lucide-react";
import { findAnswer, quickReplies } from "@/data/faq";
import { waLink } from "@/lib/format";

interface Msg { from: "bot" | "me"; text: string; at: number; wa?: boolean }
const KEY = "hanavelle-concierge";
const WA_DEFAULT = "Hello Hanavelle, I'd like to know more about your bags.";
const greeting: Msg = { from: "bot", text: "Welcome to Hanavelle. How may I help you today?", at: 0 };

const time = (t: number) => (t ? new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "");

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} className={className} aria-hidden>
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" strokeLinejoin="round" />
      <path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.4-2.4l.9-1-1-2z" strokeLinejoin="round" />
    </svg>
  );
}

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try { const s = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (Array.isArray(s) && s.length) setMsgs(s); } catch { /* ignore */ }
  }, []);
  useEffect(() => { sessionStorage.setItem(KEY, JSON.stringify(msgs)); endRef.current?.scrollIntoView({ block: "end" }); }, [msgs, typing]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "me", text, at: Date.now() }]);
    setInput(""); setTyping(true);
    const hit = findAnswer(text);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, hit
        ? { from: "bot", text: hit.answer, at: Date.now() }
        : { from: "bot", text: "I'm not certain about that one. Would you like to continue on WhatsApp?", at: Date.now(), wa: true }]);
    }, 700);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <section role="dialog" aria-label="Hanavelle Concierge" className="shadow-drawer animate-fade-up flex h-[min(560px,calc(100vh-140px))] w-[calc(100vw-40px)] max-w-[380px] flex-col border bg-background">
          <header className="flex items-center justify-between border-b bg-ink px-5 py-4 text-ink-foreground">
            <div>
              <p className="text-[14px] tracking-[0.06em]">Hanavelle Concierge</p>
              <p className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-foreground/70"><span className="size-1.5 rounded-full bg-success" /> Online</p>
            </div>
            <div className="flex">
              <button onClick={() => setOpen(false)} aria-label="Minimise chat" className="p-2 opacity-80 hover:opacity-100"><Minus className="size-4" strokeWidth={1.25} /></button>
              <button onClick={() => { setOpen(false); setMsgs([greeting]); }} aria-label="Close and clear chat" className="p-2 opacity-80 hover:opacity-100"><X className="size-4" strokeWidth={1.25} /></button>
            </div>
          </header>
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.from === "me" ? "items-end" : "items-start"}`}>
                <div className={`max-w-[85%] px-4 py-3 text-[13px] leading-relaxed ${m.from === "me" ? "bg-primary text-primary-foreground" : "bg-surface-alt"}`}>
                  {m.text}
                  {m.wa && (
                    <a href={waLink(WA_DEFAULT)} target="_blank" rel="noreferrer" className="label-caps mt-3 flex items-center gap-2 border border-foreground px-3 py-2 text-[10px] hover:bg-foreground hover:text-background">
                      <WhatsAppIcon className="size-4" /> Continue on WhatsApp
                    </a>
                  )}
                </div>
                {m.at > 0 && <span className="mt-1 text-[10px] text-muted-foreground">{time(m.at)}</span>}
              </div>
            ))}
            {typing && (
              <div className="flex w-fit gap-1 bg-surface-alt px-4 py-3" aria-label="Concierge is typing">
                {[0, 150, 300].map((d) => <span key={d} className="size-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${d}ms` }} />)}
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto border-t px-5 py-3">
            {quickReplies.map((q) => (
              <button key={q.id} onClick={() => ask(q.label)} className="shrink-0 border px-3 py-1.5 text-[12px] hover:border-foreground">{q.label}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex items-center border-t">
            <label htmlFor="concierge-input" className="sr-only">Type your question</label>
            <input id="concierge-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about delivery, returns, care"
              className="h-12 flex-1 bg-transparent px-5 text-[13px] outline-none placeholder:text-muted-foreground" />
            <button type="submit" aria-label="Send message" className="grid h-12 w-12 place-items-center hover:text-primary"><Send className="size-4" strokeWidth={1.25} /></button>
          </form>
        </section>
      )}
      <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close concierge chat" : "Open concierge chat"} aria-expanded={open}
        className="label-caps flex h-11 items-center gap-2 border bg-background px-4 text-[10px] transition-colors hover:bg-surface-alt">
        <span className="size-1.5 rounded-full bg-success" /> Concierge
      </button>
      <a href={waLink(WA_DEFAULT)} target="_blank" rel="noreferrer" aria-label="Chat with Hanavelle on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover">
        <WhatsAppIcon className="size-6" />
      </a>
    </div>
  );
}

export { WhatsAppIcon };
