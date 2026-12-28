export default function PageHead({ title, text }: { title: string; text: string }) {
  return <header className="bg-ink text-white"><div className="mx-auto max-w-6xl px-4 py-14"><h1 className="text-4xl md:text-5xl font-extrabold">{title}</h1><p className="mt-3 max-w-xl text-white/70">{text}</p></div></header>;
}
