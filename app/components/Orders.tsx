"use client";
import { useCallback, useEffect, useState } from "react";
import { call } from "../../lib/auth-client";
type Order = { _id: string; title: string; amount: number; status: string; paymentStatus: string; next: string | null };
export default function Orders() {
  const [rows, setRows] = useState<Order[] | null>(null);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => call("/orders").then(setRows).catch((e) => setMsg(e.message)), []);
  useEffect(() => { load(); }, [load]);
  return (
    <section><h2 className="text-xl font-bold mb-3">Orders and sales</h2>
      <p role="alert">{msg}</p>
      {!rows ? !msg && <p>Loading orders</p> : !rows.length ? <p>No orders yet.</p> : rows.map((o) => (
        <div key={o._id} className="bg-white border border-ink/10 rounded-lg p-3 mb-2 flex flex-wrap gap-3 justify-between items-center">
          <span><b>{o.title}</b>, ৳ {o.amount}<br /><small>Order {o._id}: {o.status}, payment {o.paymentStatus}</small></span>
          {o.next && <button className="btn" onClick={() => call(`/orders/${o._id}`, "PATCH", { status: o.next }).then(load).catch((e) => setMsg(e.message))}>Mark as {o.next}</button>}
        </div>))}
    </section>
  );
}
