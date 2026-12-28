"use client";
import { useCallback, useEffect, useState } from "react";
import { call } from "../../lib/auth-client";
type Order = { _id: string; title: string; amount: number; status: string; paymentStatus: string; next: string | null; shippingAddress: string };

async function receipt(o: Order) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF();
  pdf.setFontSize(20); pdf.text("Bechedaw.com Payment Receipt", 20, 25);
  pdf.setFontSize(12);
  pdf.text(pdf.splitTextToSize(`Order: ${o._id}\nItem: ${o.title}\nAmount: BDT ${o.amount}\nPayment: ${o.paymentStatus}\nStatus: ${o.status}\nShip to: ${o.shippingAddress}`, 170), 20, 45);
  pdf.save(`receipt-${o._id}.pdf`);
}

export default function Orders() {
  const [rows, setRows] = useState<Order[] | null>(null);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => call("/orders").then(setRows).catch((e) => setMsg(e.message)), []);
  useEffect(() => { load(); }, [load]);
  async function review(e: React.FormEvent<HTMLFormElement>, orderId: string) {
    e.preventDefault();
    const form = e.currentTarget;
    try { await call("/reviews", "POST", { orderId, ...Object.fromEntries(new FormData(form)) }); form.reset(); setMsg("Review saved"); }
    catch (err) { setMsg((err as Error).message); }
  }
  return (
    <section><h2 className="mb-3 text-xl font-bold">Orders and sales</h2>
      <p role="status" className="font-semibold">{msg}</p>
      {!rows ? <p>Loading orders</p> : !rows.length ? <p>No orders yet.</p> : rows.map((o) => (
        <div key={o._id} className="mb-2 space-y-3 rounded-2xl border border-ink/10 bg-white p-4">
          <p><b>{o.title}</b>, ৳ {o.amount}<br /><small>Order {o._id}: {o.status}, payment {o.paymentStatus}</small></p>
          <div className="flex flex-wrap gap-2">
            {o.next && <button className="btn" onClick={() => call(`/orders/${o._id}`, "PATCH", { status: o.next }).then(load).catch((e) => setMsg(e.message))}>Mark as {o.next}</button>}
            {o.paymentStatus === "paid" && <button className="field font-semibold" onClick={() => receipt(o)}>Download receipt</button>}
          </div>
          {o.status === "delivered" && <details><summary className="cursor-pointer font-semibold">Leave a review (buyer)</summary>
            <form onSubmit={(e) => review(e, o._id)} className="mt-2 flex flex-wrap gap-2">
              <select name="rating" aria-label="Rating" className="field">{[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} ★</option>)}</select>
              <input name="comment" required maxLength={500} placeholder="Your experience" aria-label="Comment" className="field flex-1" />
              <button className="btn">Submit</button></form></details>}
        </div>))}
    </section>
  );
}
