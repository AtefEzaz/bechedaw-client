"use client";
import { useState } from "react";
import { call } from "../../lib/auth-client";
export default function Buy({ id }: { id: string }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form className="grid gap-3 max-w-md" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setMsg("");
      try {
        const { url } = await call("/orders", "POST", { listingId: id, ...Object.fromEntries(new FormData(e.currentTarget)) });
        location.assign(url);
      } catch (err) { setMsg((err as Error).message); setBusy(false); }
    }}>
      <input name="address" required minLength={5} placeholder="Shipping address" aria-label="Shipping address" className="field" />
      <input name="phone" required inputMode="tel" pattern="01[0-9]{9}" placeholder="Phone: 01XXXXXXXXX" aria-label="Phone" className="field" />
      <button disabled={busy} className="btn">{busy ? "Opening payment" : "Buy now"}</button>
      <p role="alert" className="text-red-700">{msg}</p>
    </form>
  );
}
