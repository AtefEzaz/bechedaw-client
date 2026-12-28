"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle, LogOut, Package, ShoppingBag } from "lucide-react";
import { authClient } from "../../lib/auth-client";
import Orders from "../components/Orders";
import Listings from "../components/Listings";
import Approvals from "../components/Approvals";

export default function Dashboard() {
  const { data, isPending } = authClient.useSession();
  const [tab, setTab] = useState("orders");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const result = new URLSearchParams(location.search).get("payment");
    if (result)
      setNotice(
        result === "success"
          ? "Payment received. Check your order below."
          : "Payment was not completed.",
      );
  }, []);
  const user = data?.user;
  if (isPending) return <p className="p-10">Loading your account</p>;
  if (!user)
    return (
      <p className="p-10">
        Please{" "}
        <Link href="/login" className="underline">
          log in
        </Link>
        .
      </p>
    );
  const admin = user.role === "admin";
  const seller = user.role === "seller" && user.sellerStatus === "approved";
  const tabs = [
    ["orders", "Orders", ShoppingBag, true],
    ["products", "Products", Package, admin || seller],
    ["approvals", "Approvals", CheckCircle, admin],
  ] as const;
  const item = "flex items-center gap-2 rounded-xl px-4 py-3 font-semibold";
  return (
    <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 pt-8 md:grid-cols-[15rem_1fr]">
      <aside className="card flex flex-col gap-1 p-4 md:sticky md:top-24 md:min-h-96">
        <div className="mb-3 border-b border-ink/10 pb-3">
          <b>{user.name}</b>
          <p className="text-sm capitalize text-ink/60">{user.role}</p>
        </div>
        {tabs
          .filter((t) => t[3])
          .map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-current={tab === id}
              className={`${item} ${tab === id ? "bg-ink text-white" : "hover:bg-paper"}`}
            >
              <Icon className="size-5" />
              {label}
            </button>
          ))}
        <button
          className={`${item} mt-auto text-red-700 hover:bg-red-50`}
          onClick={async () => {
            await authClient.signOut();
            location.assign("/");
          }}
        >
          <LogOut className="size-5" />
          Log out
        </button>
      </aside>
      <div className="min-w-0 space-y-4">
        {notice && (
          <p role="status" className="card p-4 font-bold">
            {notice}
          </p>
        )}
        {user.sellerStatus === "pending" && (
          <p className="card p-4">
            Your seller account is waiting for admin approval.
          </p>
        )}
        {tab === "orders" && <Orders />}
        {tab === "products" && <Listings />}
        {tab === "approvals" && <Approvals />}
      </div>
    </div>
  );
}
