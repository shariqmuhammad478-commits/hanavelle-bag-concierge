import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const messages = [
  "Complimentary delivery across Pakistan on orders above Rs. 15,000",
  "Cash on delivery available nationwide",
  "The Launch Collection is now live",
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % messages.length), 5000);
    return () => clearInterval(t);
  }, []);
  if (hidden) return null;
  const go = (d: number) => setI((v) => (v + d + messages.length) % messages.length);
  return (
    <div className="bg-ink text-ink-foreground" role="region" aria-label="Announcements">
      <div className="container-lux grid h-9 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
        <div className="flex">
          <button onClick={() => go(-1)} aria-label="Previous announcement" className="p-1.5 opacity-70 hover:opacity-100">
            <ChevronLeft className="size-3.5" strokeWidth={1.25} />
          </button>
          <button onClick={() => go(1)} aria-label="Next announcement" className="p-1.5 opacity-70 hover:opacity-100">
            <ChevronRight className="size-3.5" strokeWidth={1.25} />
          </button>
        </div>
        <p key={i} aria-live="polite" className="animate-fade-up text-center text-[10px] leading-tight tracking-[0.12em] uppercase sm:truncate sm:text-[11px] sm:tracking-[0.14em]">
          {messages[i]}
        </p>
        <button onClick={() => setHidden(true)} aria-label="Dismiss announcements" className="justify-self-end p-1.5 opacity-70 hover:opacity-100">
          <X className="size-3.5" strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}
