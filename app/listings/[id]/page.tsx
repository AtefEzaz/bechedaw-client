import { notFound } from "next/navigation";
import { Eye, ImageIcon, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { api, Listing } from "../../../lib/api";
import Buy from "../../components/Buy";
import AskButton from "../../components/AskButton";
import { SaveAndReviews } from "../../components/Extras";

export default async function Details({ params }: { params: Promise<{ id: string }> }) {
  const l = await api<Listing>(`/listings/${(await params).id}`);
  if (!l) notFound();
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 lg:grid-cols-2">
      <div className="card relative grid aspect-4/3 place-items-center self-start overflow-hidden">
        {l.images[0] ? <img src={l.images[0]} alt={l.title} className="size-full object-cover" /> : <ImageIcon aria-hidden className="size-16 text-leaf/40" />}
      </div>
      <div className="space-y-5">
        <p className="text-sm font-bold uppercase text-ink/50">{l.category}, {l.condition}</p>
        <h1 className="text-4xl font-extrabold">{l.title}</h1>
        <p className="price text-3xl!">৳ {l.price.toLocaleString("en-BD")}</p>
        <p className="flex flex-wrap gap-4 text-ink/60"><span className="flex gap-1"><MapPin className="size-5" />{l.location}</span><span className="flex gap-1"><Eye className="size-5" />{l.views} views</span></p>
        <p>{l.description}</p>
        <AskButton prompt={`Tell me about the listing "${l.title}" and what I should check before buying it.`} className="btn bg-tag! text-ink!"><Sparkles className="size-4" />Ask AI about this item</AskButton>
        <div className="card p-5 space-y-3"><p className="flex gap-2 font-bold"><ShieldCheck className="size-5 text-leaf" />Pay through checkout, not by direct transfer</p><Buy id={l._id} /></div>
        <SaveAndReviews id={l._id} />
      </div>
    </div>
  );
}
