export type Listing = { _id: string; title: string; description: string; price: number; category: string; condition: string; location: string; images: string[]; views: number };
export async function api<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`${process.env.API_URL}/api${path}`, { cache: "no-store" });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
