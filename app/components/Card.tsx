import Link from "next/link";
import { ArrowRight, ImageIcon, MapPin } from "lucide-react";
import type { Listing } from "../../lib/api";
export default function Card({ l }: { l: Listing }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-4/3 overflow-hidden bg-leaf/10">
        {l.images[0] ? <img loading="lazy" decoding="async" src={l.images[0]} alt={l.title} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          : <ImageIcon aria-hidden className="absolute inset-0 m-auto size-10 text-leaf/40" />}
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold capitalize">{l.condition}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-bold uppercase text-ink/50">{l.category}</p>
        <h3 className="line-clamp-1 text-lg font-bold">{l.title}</h3>
        <p className="line-clamp-2 text-sm text-ink/60">{l.description}</p>
        <p className="flex items-center gap-1 text-sm text-ink/60"><MapPin className="size-4" />{l.location}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <p className="price">৳ {l.price.toLocaleString("en-BD")}</p>
          <Link href={`/listings/${l._id}`} className="btn text-sm">View Details <ArrowRight className="size-4" /></Link>
        </div>
      </div>
    </article>
  );
}
