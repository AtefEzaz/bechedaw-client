export default function Loading() {
  return <div role="status" aria-label="Loading" className="mx-auto grid max-w-6xl gap-6 px-4 pt-12 sm:grid-cols-3">{[1,2,3,4,5,6].map((i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-ink/10" />)}</div>;
}
