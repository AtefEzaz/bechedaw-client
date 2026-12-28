import Link from "next/link";
import { ArrowRight, BookOpen, Car, Laptop, Refrigerator, Shirt, Sofa } from "lucide-react";
import PageHead from "../components/PageHead";
const cats = [["Electronics","Phones, laptops and gadgets",Laptop],["Furniture","Tables, shelves and seating",Sofa],["Vehicles","Bikes and cars",Car],["Books","Textbooks and novels",BookOpen],["Fashion","Clothing and shoes",Shirt],["Home Appliances","Kitchen and household items",Refrigerator]] as const;
export default function Categories() {
  return <><PageHead title="Categories" text="Pick a category to start browsing." />
    <div className="mx-auto grid max-w-6xl gap-5 px-4 pt-12 sm:grid-cols-2 lg:grid-cols-3">{cats.map(([c, d, Icon]) => <Link key={c} href={`/browse?category=${encodeURIComponent(c)}`} className="card group flex h-full flex-col p-7"><Icon className="size-10 text-leaf" /><h2 className="mt-5 text-xl font-bold">{c}</h2><p className="text-ink/60">{d}</p><span className="mt-5 flex items-center gap-2 font-bold text-leaf">Browse <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div></>;
}
