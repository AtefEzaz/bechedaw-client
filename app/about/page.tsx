import PageHead from "../components/PageHead";
const items = [["The problem","Social media buy and sell groups are hard to search and hard to trust."],["Our approach","Admins approve sellers and review listings before they are published."],["For buyers","Filter by price, condition and area, then pay through checkout."],["For sellers","List what you no longer need and follow each sale."]];
export default function About() {
  return <><PageHead title="About Bechedaw" text="A marketplace that gives pre-owned goods a second owner." />
    <div className="mx-auto grid max-w-6xl gap-5 px-4 pt-12 md:grid-cols-2">{items.map(([t, d]) => <section key={t} className="card p-8"><h2 className="text-xl font-bold">{t}</h2><p className="mt-2 text-ink/60">{d}</p></section>)}</div></>;
}
