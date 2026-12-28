"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="px-4 py-24 text-center"><h1 className="text-3xl font-extrabold">Something went wrong</h1><p className="mt-2 mb-6 text-ink/60">Please try again.</p><div className="flex justify-center gap-3"><button onClick={reset} className="btn">Try again</button><Link href="/" className="field font-bold">Go to homepage</Link></div></div>;
}
