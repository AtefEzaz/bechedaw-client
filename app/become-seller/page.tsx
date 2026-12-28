"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient, call } from "../../lib/auth-client";

export default function BecomeSeller() {
  const { data, isPending } = authClient.useSession();
  const [status, setStatus] = useState("");
  const [doc, setDoc] = useState("");
  const [msg, setMsg] = useState("");
  const user = data?.user;
  useEffect(() => { if (user) call("/apply").then((a) => setStatus(a?.status || "")).catch((e) => setMsg(e.message)); }, [user?.id]);
  if (isPending) return <p className="p-10">Loading</p>;
  if (!user) return <p className="p-10">Please <Link href="/login" className="underline">log in</Link>.</p>;
  if (user.role !== "user" || status === "pending") return <p className="p-10">{status === "pending" ? "Your application is pending." : "This page is for buyer accounts."} <Link href="/dashboard" className="underline">Go to dashboard</Link></p>;
  async function pick(file?: File) {
    if (!file) return;
    const img = await createImageBitmap(file);
    const k = Math.min(1, 900 / Math.max(img.width, img.height));
    const c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    setDoc(c.toDataURL("image/jpeg", 0.75));
  }
  return (
    <form className="card mx-auto mt-10 grid max-w-md gap-3 p-6" onSubmit={async (e) => {
      e.preventDefault();
      try { await call("/apply", "POST", { ...Object.fromEntries(new FormData(e.currentTarget)), document: doc }); setStatus("pending"); }
      catch (err) { setMsg((err as Error).message); }
    }}>
      <h1 className="text-2xl font-extrabold">Become a Seller</h1>
      {status === "rejected" && <p>Your last application was rejected. You can apply again.</p>}
      <input name="businessName" required placeholder="Business name" aria-label="Business name" className="field" />
      <textarea name="businessDescription" required placeholder="What will you sell?" aria-label="Description" className="field" />
      <label className="text-sm font-semibold">NID or document photo<input type="file" accept="image/*" required onChange={(e) => pick(e.target.files?.[0]).catch(() => setMsg("That image could not be read."))} /></label>
      <p role="alert">{msg}</p>
      <button disabled={!doc} className="btn">Send application</button>
    </form>
  );
}
