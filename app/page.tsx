import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpen,
  Car,
  ClipboardCheck,
  Laptop,
  Lock,
  Refrigerator,
  Shirt,
  ShieldCheck,
  Sofa,
  Sparkles,
  Star,
} from "lucide-react";
import Card from "./components/Card";
import Reveal from "./components/Reveal";
import AskButton from "./components/AskButton";
import { api, Listing } from "../lib/api";

const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
async function Featured() {
  const data = await api<{ items: Listing[] }>("/listings?featured=1");
  if (!data)
    return (
      <p className="card p-8">Listings could not load. Refresh in a moment.</p>
    );
  if (!data.items.length)
    return <p className="card p-8">No featured listings yet.</p>;
  return (
    <div className={grid}>
      {data.items.map((l) => (
        <Card key={l._id} l={l} />
      ))}
    </div>
  );
}
const cats = [
  ["Electronics", Laptop],
  ["Furniture", Sofa],
  ["Vehicles", Car],
  ["Books", BookOpen],
  ["Fashion", Shirt],
  ["Home Appliances", Refrigerator],
] as const;
const why = [
  ["Verified Sellers", "Admins approve every seller.", ShieldCheck],
  [
    "Moderated Listings",
    "Each item is reviewed before it goes live.",
    ClipboardCheck,
  ],
  ["Secure Payments", "Checkout runs through SSLCommerz.", Lock],
  ["Community Reviews", "Buyer ratings build seller trust.", Star],
  [
    "AI Shopping Assistant",
    "Describe what you need and get matches.",
    Sparkles,
  ],
] as const;
const steps = [
  ["Create your account", "Join as a buyer or a seller."],
  ["List or browse", "Post an item or find one."],
  ["Pay securely", "Complete a safe checkout."],
  ["Receive and review", "Confirm delivery and rate the seller."],
];
const prompts = [
  "Used iPhone under 30,000 in Dhaka",
  "Study table below 8,000",
  "Which laptop suits a student?",
];
const title = "text-3xl md:text-4xl font-extrabold mb-8";

export default function Home() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.08]">
              Pre-owned finds,{" "}
              <span className="text-tag">from people nearby.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/75">
              Buy and sell with approved sellers, reviewed listings and secure
              payment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn bg-tag! text-ink!">
                Start Selling <ArrowRight className="size-4" />
              </Link>
              <Link href="/browse" className="btn border border-white/30">
                Explore Listings
              </Link>
            </div>
          </Reveal>
          <Reveal className="rounded-3xl border border-white/15 bg-white/10 p-6">
            <p className="flex items-center gap-2 font-bold">
              <Sparkles className="size-5 text-tag" />
              Ask Bechedaw Assistant
            </p>
            <p className="mt-2 text-white/70">
              Say what you want, with your budget and area.
            </p>
            <div className="mt-5 grid gap-3">
              {prompts.map((p) => (
                <AskButton
                  key={p}
                  prompt={p}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 text-left font-semibold text-ink hover:bg-tag"
                >
                  {p}
                  <ArrowRight className="size-4 shrink-0" />
                </AskButton>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <div className="mx-auto max-w-6xl space-y-24 px-4 pt-20">
        <section id="categories">
          <h2 className={title}>Popular categories</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {cats.map(([c, Icon]) => (
              <Link
                key={c}
                href={`/browse?category=${encodeURIComponent(c)}`}
                className="card grid h-36 place-items-center content-center gap-3 p-3 text-center text-sm font-bold"
              >
                <span className="rounded-2xl bg-leaf/10 p-3">
                  <Icon className="size-7 text-leaf" />
                </span>
                {c}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2 className={title}>Featured listings</h2>
          <Suspense
            fallback={
              <div className={grid}>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-96 animate-pulse rounded-2xl bg-ink/10"
                  />
                ))}
              </div>
            }
          >
            <Featured />
          </Suspense>
        </section>
        <section id="how">
          <h2 className={title}>How Bechedaw.com works</h2>
          <ol className="grid gap-4 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="card p-6">
                <span className="grid size-10 place-items-center rounded-full bg-tag font-extrabold">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-bold">{t}</h3>
                <p className="text-sm text-ink/60">{d}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className={title}>Why choose Bechedaw.com?</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {why.map(([t, d, Icon]) => (
              <Reveal key={t} className="card p-5">
                <Icon className="size-7 text-leaf" />
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="text-sm text-ink/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-tag p-8 md:p-12">
          <div>
            <h2 className="text-3xl font-extrabold">
              Something sitting unused?
            </h2>
            <p className="mt-2">List it and let a neighbour put it to work.</p>
          </div>
          <Link href="/register" className="btn">
            Start Selling
          </Link>
        </Reveal>
      </div>
    </>
  );
}
