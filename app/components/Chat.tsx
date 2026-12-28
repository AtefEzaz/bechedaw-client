"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
type Item = { _id: string; title: string; price: number; location: string };
type Msg = { me?: boolean; text: string; items?: Item[] };

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState<Msg[]>([{ text: "Hi, I'm Bechedaw Assistant. Tell me what you need, your budget and area." }]);
  const end = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [log, busy, open]);
  async function ask(message: string) {
    if (!message || pending.current) return;
    pending.current = true; setBusy(true); setLog((l) => [...l, { me: true, text: message }]);
    try {
      const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/assistant`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message }) });
      const d = await r.json();
      setLog((l) => [...l, { text: r.ok ? d.reply : d.message, items: d.items }]);
    } catch { setLog((l) => [...l, { text: "I can't connect right now. Please try again." }]); }
    pending.current = false; setBusy(false);
  }
  useEffect(() => {
    const on = (e: Event) => { setOpen(true); const p = (e as CustomEvent<string>).detail; if (p) ask(p); };
    window.addEventListener("ask-assistant", on);
    return () => window.removeEventListener("ask-assistant", on);
  }, []);
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const message = String(new FormData(form).get("q")).trim();
    if (!message || pending.current) return;
    form.reset(); ask(message);
  }
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
      {open && <div className="w-[min(26rem,calc(100vw-2rem))] overflow-hidden bg-white border border-ink/10 rounded-3xl shadow-2xl">
        <p className="flex items-center gap-3 bg-ink p-4 font-bold text-white"><Sparkles className="size-6 text-tag" /><span>Bechedaw Assistant<small className="block font-normal text-white/60">AI shopping help</small></span></p>
        <div aria-live="polite" className="h-[min(24rem,50vh)] overflow-y-auto p-3 space-y-3 text-sm">
          {log.map((m, i) => <div key={i} className={m.me ? "text-right" : ""}>
            <p className={`inline-block rounded-lg px-3 py-2 whitespace-pre-wrap ${m.me ? "bg-tag/40" : "bg-paper"}`}>{m.text}</p>
            {m.items?.map((x) => <Link key={x._id} href={`/listings/${x._id}`} className="block border border-ink/10 rounded-lg p-2 mt-1"><b>{x.title}</b><br />৳ {x.price}, {x.location}</Link>)}
          </div>)}
          {busy && <p className="animate-pulse">Searching listings…</p>}
          <div ref={end} />
        </div>
        <form onSubmit={send} className="flex gap-2 p-3 border-t border-ink/10"><input name="q" maxLength={500} placeholder="Used iPhone under 30,000" aria-label="Message" className="field flex-1" /><button disabled={busy} aria-label="Send" className="btn"><Send className="size-4" /></button></form>
      </div>}
      <button className="btn rounded-full! bg-tag! text-ink! shadow-2xl ring-4 ring-white" onClick={() => setOpen(!open)}>{open ? <><X className="size-5" />Close</> : <><Sparkles className="size-5" />Ask AI Assistant</>}</button>
    </div>
  );
}
