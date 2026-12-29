"use client";
import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

// Replace these with your real contact details and social pages.
const contact = {
  email: "support@bechedaw.com",
  phone: "+880 1772-839263",
  address: "Bashundhara R/A, Dhaka",
};
const social = [
  ["𝕏", "X", "https://x.com"],
  ["f", "Facebook", "https://facebook.com"],
  ["in", "LinkedIn", "https://linkedin.com"],
];
const columns = [
  [
    "Marketplace",
    [
      ["Browse Listings", "/browse"],
      ["Categories", "/categories"],
      ["Start Selling", "/register"],
    ],
  ],
  [
    "Company",
    [
      ["About Us", "/about"],
      ["Contact", "/contact"],
      ["Terms", "/terms"],
    ],
  ],
] as const;

export default function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer id="contact" className="mt-24 bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 border-b border-white/10 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">
              Need help with a purchase or a listing?
            </h2>
            <p className="mt-3 text-white/70">
              Send us your question by email.
            </p>
            <ul className="mt-6 space-y-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex gap-3 hover:text-tag"
                >
                  <Mail className="size-5" />
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="size-5" />
                {contact.phone}
              </li>
              <li className="flex gap-3">
                <MapPin className="size-5" />
                {contact.address}
              </li>
            </ul>
          </div>
          <form
            className="grid gap-3 rounded-3xl bg-white p-6 text-ink"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Message from ${f.get("name")}`)}&body=${encodeURIComponent(String(f.get("message")))}`;
            }}
          >
            <input
              name="name"
              required
              placeholder="Your name"
              aria-label="Your name"
              className="field"
            />
            <textarea
              name="message"
              required
              rows={4}
              placeholder="How can we help?"
              aria-label="Message"
              className="field"
            />
            <button className="btn">Open in email app</button>
          </form>
        </div>
        <div className="grid gap-10 py-12 md:grid-cols-4">
          <div>
            <p className="text-2xl font-extrabold">Bechedaw.com</p>
            <p className="mt-3 text-white/70">
              A community marketplace for pre-owned goods.
            </p>
            <div className="mt-4 flex gap-3">
              {social.map(([icon, name, url]) => (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  className="grid size-10 place-items-center rounded-full border border-white/20 font-bold hover:bg-tag hover:text-ink"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
          {columns.map(([head, items]) => (
            <nav key={head} className="grid content-start gap-2">
              <p className="font-bold text-tag">{head}</p>
              {items.map(([n, h]) => (
                <Link
                  key={n}
                  href={h}
                  className="text-white/70 hover:text-white"
                >
                  {n}
                </Link>
              ))}
            </nav>
          ))}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <p className="font-bold text-tag">Newsletter</p>
            <input
              type="email"
              required
              placeholder="Your email"
              aria-label="Your email"
              className="field mt-3 w-full text-ink"
            />
            <button className="btn mt-2 w-full bg-tag! text-ink!">
              Subscribe
            </button>
            {done && (
              <p role="status" className="mt-2 text-sm">
                Preview only: your email was not saved.
              </p>
            )}
          </form>
        </div>
        <p className="border-t border-white/10 pt-5 pb-24 text-center text-sm text-white/60">
          © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
          Developed by{" "}
          <a
            href="https://atef-akbar-ezaz.vercel.app"
            className="text-tag hover:underline"
          >
            Atef Akbar Ezaz
          </a>{" "}
        </p>
      </div>
    </footer>
  );
}
