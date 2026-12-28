"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { call } from "../../lib/auth-client";
const box = "mb-2 flex flex-wrap items-center gap-2 rounded-2xl border border-ink/10 bg-white p-3";
type Review = { _id: string; reviewerName: string; rating: number; comment: string };

export function Saved() {
  const [rows, setRows] = useState<{ _id: string; title: string; price: number; status: string }[]>([]);
  useEffect(() => { call("/wishlist").then(setRows).catch(() => {}); }, []);
  return <section>{!rows.length ? <p>No saved products yet.</p> : rows.map((r) => <div key={r._id} className={box}>
    <span className="flex-1">{r.title}, ৳ {r.price}</span>{r.status === "active" ? <Link className="btn" href={`/listings/${r._id}`}>View</Link> : <span>{r.status}</span>}</div>)}</section>;
}

export function SaveAndReviews({ id }: { id: string }) {
  const [msg, setMsg] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => { fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/seller-reviews/${id}`).then((r) => r.json()).then((d) => Array.isArray(d) && setReviews(d)).catch(() => {}); }, [id]);
  return <div className="space-y-3">
    <button className="field font-bold" onClick={() => call(`/wishlist/${id}`, "POST").then((r) => setMsg(r.saved ? "Saved to wishlist" : "Removed from wishlist")).catch((e) => setMsg(e.message))}>♡ Save for later</button>
    <p role="status">{msg}</p>
    <h2 className="font-bold">Seller reviews</h2>
    {!reviews.length ? <p className="text-ink/60">No reviews yet.</p> : reviews.map((r) => <p key={r._id}><b>{r.reviewerName}</b> {r.rating} ★<br />{r.comment}</p>)}
  </div>;
}

type Data = { users: { _id: string; name: string; email: string; role: string; sellerStatus?: string; isBanned?: boolean }[];
  applications: { _id: string; businessName: string; businessDescription: string; nidOrDocument: string }[]; reviews: Review[] };
export function Manage() {
  const [data, setData] = useState<Data | null>(null);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const load = () => call("/admin/overview").then(setData).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);
  const act = (path: string, method: string, body?: object) => confirm("Are you sure?") && call(path, method, body).then(load).catch((e) => setMsg(e.message));
  if (!data) return <p>{msg || "Loading"}</p>;
  return <div className="space-y-8">
    <p role="alert">{msg}</p>
    <section><h2 className="mb-3 text-xl font-bold">Seller applications</h2>
      {!data.applications.length ? <p>Nothing waiting.</p> : data.applications.map((a) => <div key={a._id} className={box}>
        <img src={a.nidOrDocument} alt="Applicant document" className="max-h-40 rounded-lg" /><span className="flex-1"><b>{a.businessName}</b><br />{a.businessDescription}</span>
        <button className="btn" onClick={() => act(`/admin/applications/${a._id}`, "PATCH", { approve: true })}>Approve</button>
        <button className="field" onClick={() => act(`/admin/applications/${a._id}`, "PATCH", { approve: false })}>Reject</button></div>)}</section>
    <section><h2 className="mb-3 text-xl font-bold">Users</h2>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" aria-label="Search users" className="field mb-3 w-full" />
      {data.users.filter((u) => u.role !== "admin" && `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase())).map((u) => <div key={u._id} className={box}>
        <span className="flex-1"><b>{u.name}</b> ({u.email})<br /><small>{u.role} {u.sellerStatus} {u.isBanned && "banned"}</small></span>
        {[u.isBanned ? "unban" : "ban", u.role === "seller" && u.sellerStatus === "approved" ? "suspend" : "promote"].map((action) =>
          <button key={action} className="field capitalize" onClick={() => act(`/admin/users/${u._id}`, "PATCH", { action })}>{action}</button>)}</div>)}</section>
    <section><h2 className="mb-3 text-xl font-bold">Reviews</h2>
      {data.reviews.map((r) => <div key={r._id} className={box}><span className="flex-1">{r.reviewerName}, {r.rating} ★: {r.comment}</span>
        <button className="field text-red-700" onClick={() => act(`/admin/reviews/${r._id}`, "DELETE")}>Remove</button></div>)}</section>
  </div>;
}
