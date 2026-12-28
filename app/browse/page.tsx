import Link from "next/link";
import Card from "../components/Card";
import PageHead from "../components/PageHead";
import { api, Listing } from "../../lib/api";

export default async function Browse({ searchParams }: { searchParams: Promise<Record<string,string>> }) {
  const p = await searchParams;
  const data = await api<{ items: Listing[]; page: number; pages: number; total: number }>(`/listings?${new URLSearchParams(p)}`);
  const select = (name: string, label: string, opts: string[][]) => (
    <select name={name} aria-label={label} defaultValue={p[name] || ""} className="field">
      <option value="">{label}</option>{opts.map(([v,t]) => <option key={v} value={v}>{t}</option>)}
    </select>);
  const same = (a: string[]) => a.map((x) => [x, x]);
  return (
    <><PageHead title="Browse listings" text="Search, filter and sort approved listings." />
    <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 pt-10 lg:grid-cols-[16rem_1fr]">
      <form key={JSON.stringify(p)} className="card grid grid-cols-2 gap-3 p-4 lg:sticky lg:top-24 lg:grid-cols-1">
        <input name="q" placeholder="Search" defaultValue={p.q} className="field" />
        {select("category","All categories",same(["Electronics","Furniture","Vehicles","Books","Fashion","Home Appliances"]))}
        {select("condition","Any condition",same(["new","like-new","used","refurbished"]))}
        <input name="location" placeholder="Location" defaultValue={p.location} className="field" />
        <input name="min" type="number" min="0" placeholder="Min price" defaultValue={p.min} className="field" />
        <input name="max" type="number" min="0" placeholder="Max price" defaultValue={p.max} className="field" />
        {select("sort","Newest first",[["low","Price: low to high"],["high","Price: high to low"],["popular","Most viewed"]])}
        <button className="btn">Apply filters</button>
        <Link href="/browse" className="self-center text-center text-sm underline">Clear all</Link>
      </form>
      <div>
      {!data ? <p>Listings could not load. Refresh in a moment.</p> : !data.items.length ? <p>No matches. <Link href="/browse" className="underline">Clear filters</Link></p> : <>
        <p className="mb-4">{data.total} results</p>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{data.items.map((l) => <Card key={l._id} l={l} />)}</div>
        <div className="flex gap-2 mt-8">{Array.from({ length: data.pages }, (_, i) => <Link key={i} href={`/browse?${new URLSearchParams({ ...p, page: String(i+1) })}`} className={`field ${data.page === i+1 ? "bg-tag!" : ""}`}>{i+1}</Link>)}</div>
      </>}
      </div>
    </div></>
  );
}
