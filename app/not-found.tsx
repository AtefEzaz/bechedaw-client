import Link from "next/link";
export default function NotFound() {
  return <div className="text-center py-24"><h1 className="text-3xl font-bold mb-6">Page not found</h1><Link href="/" className="btn">Go to homepage</Link></div>;
}
