"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "../../lib/auth-client";
const links = [["Home","/"],["Browse Listings","/browse"],["Categories","/categories"],["About Us","/about"],["Contact","/contact"]];

export default function Navbar() {
  const { data, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const user = data?.user;
  const close = () => { setOpen(false); setMenu(false); };
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-ink/10">
      <div className="max-w-6xl mx-auto p-3 flex flex-wrap items-center gap-3 justify-between">
        <Link href="/" onClick={close} className="text-2xl font-bold">Bechedaw.com</Link>
        <button className="lg:hidden field" aria-expanded={open} onClick={() => setOpen(!open)}>☰ Menu</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-end`}>
          <nav className="flex flex-col lg:flex-row gap-3 text-sm font-semibold">{links.map(([n,h]) => <Link key={n} href={h} onClick={close} className="hover:underline">{n}</Link>)}</nav>
          <form action="/browse"><input name="q" placeholder="Search products" aria-label="Search products" className="field w-full lg:w-44" /></form>
          {isPending ? <span className="size-9 rounded-full bg-ink/10 animate-pulse" /> : !user ? (
            <div className="flex gap-2"><Link href="/login" onClick={close} className="field font-semibold">Login</Link><Link href="/register" onClick={close} className="btn">Register</Link></div>
          ) : (
            <div className="relative">
              <button aria-expanded={menu} aria-label="Account menu" onClick={() => setMenu(!menu)}>
                {user.image ? <img src={user.image} alt="" className="size-10 rounded-full object-cover" /> : <span className="grid size-10 place-items-center rounded-full bg-tag font-bold">{user.name[0]}</span>}
              </button>
              {menu && <div className="lg:absolute right-0 mt-2 w-48 bg-white border border-ink/10 rounded-lg shadow-lg p-2 grid">
                {[["Dashboard","/dashboard"],["My Orders","/dashboard"]].map(([n,h]) => <Link key={n} href={h} onClick={close} className="p-2 hover:bg-paper rounded">{n}</Link>)}
                <button className="p-2 text-left text-red-700" onClick={async () => { await authClient.signOut(); location.assign("/"); }}>Logout</button>
              </div>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
