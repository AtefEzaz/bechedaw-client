"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "../../lib/auth-client";

const shrink = async (file: File) => {
  const img = await createImageBitmap(file);
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const s = Math.min(img.width, img.height);
  c.getContext("2d")!.drawImage(
    img,
    (img.width - s) / 2,
    (img.height - s) / 2,
    s,
    s,
    0,
    0,
    128,
    128,
  );
  return c.toDataURL("image/jpeg", 0.8);
};

export default function AuthForm({ register }: { register?: boolean }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [photo, setPhoto] = useState("");
  const [intent, setIntent] = useState("buy");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    if (register && !photo) return setMsg("Choose a profile photo.");
    if (register && !/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(f.password))
      return setMsg(
        "Use 6+ characters with an uppercase and a lowercase letter.",
      );
    setBusy(true);
    const { error } = register
      ? await authClient.signUp.email({
          name: f.name,
          email: f.email,
          password: f.password,
          image: photo,
          wantsToSell: intent === "sell",
        })
      : await authClient.signIn.email({ email: f.email, password: f.password });
    if (error) {
      setMsg(error.message || "Something went wrong. Try again.");
      setBusy(false);
    } else location.assign("/dashboard");
  }
  const label = "grid gap-1 text-sm font-semibold";
  return (
    <div className="max-w-md mx-auto px-4 pt-12">
      <form
        onSubmit={submit}
        className="bg-white border border-ink/10 rounded-xl shadow-sm p-6 grid gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold">
            {register ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-ink/60">
            {register
              ? "Buy or sell in your community."
              : "Log in to continue."}
          </p>
        </div>
        {register && (
          <>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["buy", "I want to Buy"],
                ["sell", "I want to Sell"],
              ].map(([v, t]) => (
                <button
                  type="button"
                  key={v}
                  aria-pressed={intent === v}
                  onClick={() => setIntent(v)}
                  className={`rounded-lg border-2 p-3 font-semibold ${intent === v ? "border-ink bg-tag/20" : "border-ink/10"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            {intent === "sell" && (
              <p className="text-sm text-ink/60">
                An admin approves seller accounts before you can list.
              </p>
            )}
            <label className={label}>
              Full name
              <input
                name="name"
                required
                autoComplete="name"
                className="field"
              />
            </label>
          </>
        )}
        <label className={label}>
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
          />
        </label>
        <label className={label}>
          Password
          <input
            name="password"
            type={show ? "text" : "password"}
            required
            minLength={6}
            autoComplete={register ? "new-password" : "current-password"}
            className="field"
          />
        </label>
        <label className="text-sm flex gap-2">
          <input
            type="checkbox"
            checked={show}
            onChange={(e) => setShow(e.target.checked)}
          />
          Show password
        </label>
        {register && (
          <label className={label}>
            Profile photo
            <span className="flex gap-3 items-center">
              {photo && (
                <img
                  src={photo}
                  alt="Your photo"
                  className="size-12 rounded-full"
                />
              )}
              <input
                type="file"
                accept="image/*"
                aria-label="Product photo"
                className="field w-full cursor-pointer file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gray-100 file:px-3 file:py-1 file:font-semibold"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file)
                    shrink(file)
                      .then(setPhoto)
                      .catch(() => setMsg("That image could not be read."));
                }}
              />
            </span>
          </label>
        )}
        {msg && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 text-red-800 p-3 text-sm"
          >
            {msg}
          </p>
        )}
        <button disabled={busy} className="btn w-full">
          {busy ? "Please wait" : register ? "Create account" : "Log in"}
        </button>
        <button
          type="button"
          className="field w-full font-bold"
          onClick={async () => {
            const { error } = await authClient.signIn.social({
              provider: "google",
              callbackURL: "/dashboard",
            });
            if (error) setMsg(error.message || "Google login failed.");
          }}
        >
          Continue with Google
        </button>
        <p className="text-sm text-center">
          {register ? "Already registered?" : "New here?"}{" "}
          <Link
            href={register ? "/login" : "/register"}
            className="underline font-semibold"
          >
            {register ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </div>
  );
}
