"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, Sparkles } from "lucide-react";

export default function CommandBar() {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!ref.current?.open) ref.current?.showModal(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  function run(ai: boolean, text = q.trim()) {
    if (!text) return;
    ref.current?.close(); setQ("");
    if (ai) window.dispatchEvent(new CustomEvent("ask-assistant", { detail: text }));
    else router.push(`/browse?q=${encodeURIComponent(text)}`);
  }
  const row = "flex w-full items-center gap-3 rounded-xl p-3 text-left font-semibold hover:bg-paper";
  return (<>
    <button onClick={() => ref.current?.showModal()} className="field fixed bottom-4 left-4 z-30 flex items-center gap-2 text-sm font-bold shadow-lg"><Search className="size-4" />Quick search<kbd className="hidden sm:inline rounded bg-paper px-2 text-xs">Ctrl K</kbd></button>
    <dialog ref={ref} aria-label="Quick search" onClick={(e) => e.target === ref.current && ref.current?.close()} className="mx-auto mt-24 w-[min(36rem,92vw)] rounded-3xl p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm">
      <form onSubmit={(e) => { e.preventDefault(); run(true); }} className="p-4">
        <input autoFocus value={q} maxLength={500} onChange={(e) => setQ(e.target.value)} placeholder="What are you looking for?" aria-label="What are you looking for?" className="field w-full text-lg" />
        <div className="mt-3">
          <button type="submit" className={row}><Sparkles className="size-5 text-leaf" />Ask AI Assistant</button>
          <button type="button" onClick={() => run(false)} className={row}><Search className="size-5 text-leaf" />Search all listings</button>
        </div>
        <p className="mt-3 border-t border-ink/10 pt-3 text-xs font-bold text-ink/50">TRY ASKING</p>
        {["Furniture under 7,000 in Mirpur", "How does payment work?"].map((p) => <button type="button" key={p} onClick={() => run(true, p)} className={row}>{p}</button>)}
      </form>
    </dialog>
  </>);
}
