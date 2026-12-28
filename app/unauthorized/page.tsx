import Link from "next/link";
import { Lock } from "lucide-react";
export default function Unauthorized() {
  return <div className="px-4 py-24 text-center"><Lock className="mx-auto size-12 text-leaf" /><h1 className="mt-4 text-3xl font-extrabold">You don’t have access to this page</h1><p className="mt-2 mb-6 text-ink/60">Log in with an account that has permission.</p><Link href="/" className="btn">Go to homepage</Link></div>;
}
