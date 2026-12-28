"use client";
import { useEffect, useState } from "react";
import { call } from "../../lib/auth-client";
type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  location: string;
  images: string[];
  status: string;
  isFeatured?: boolean;
};

async function resize(file: File) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = img.width * scale;
  c.height = img.height * scale;
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8);
}

export default function Listings() {
  const [rows, setRows] = useState<Product[] | null>(null);
  const [edit, setEdit] = useState<Partial<Product> | null>(null);
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const load = () =>
    call("/manage")
      .then(setRows)
      .catch((e) => setMsg(e.message));
  useEffect(() => {
    load();
  }, []);

  const open = (p: Partial<Product>) => {
    setEdit(p);
    setImage(p.images?.[0] || "");
    setMsg("");
  };
  async function run(task: () => Promise<void>, success: string) {
    setBusy(true);
    setMsg("");
    try {
      await task();
      setMsg(success);
    } catch (e) {
      setMsg((e as Error).message);
    }
    setBusy(false);
  }
  const save = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = {
      ...Object.fromEntries(new FormData(e.currentTarget)),
      image,
    };
    run(async () => {
      await call(
        edit?._id ? `/manage/${edit._id}` : "/manage",
        edit?._id ? "PUT" : "POST",
        body,
      );
      setEdit(null);
      await load();
    }, "Product saved");
  };
  const select = (name: "category" | "condition", options: string[]) => (
    <select
      name={name}
      aria-label={name}
      defaultValue={edit?.[name] || options[0]}
      className="field"
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
          className="field flex-1"
        />
        <button className="btn" onClick={() => open({})}>
          Add product
        </button>
      </div>
      <p role="status" className="font-semibold">
        {msg}
      </p>
      {edit && (
        <form
          key={edit._id || "new"}
          onSubmit={save}
          className="card grid gap-3 p-5 sm:grid-cols-2"
        >
          <input
            name="title"
            required
            defaultValue={edit.title}
            placeholder="Product name"
            className="field"
          />
          <input
            name="price"
            type="number"
            min="10"
            required
            defaultValue={edit.price}
            placeholder="Price (BDT)"
            className="field"
          />
          {select("category", [
            "Electronics",
            "Furniture",
            "Vehicles",
            "Books",
            "Fashion",
            "Home Appliances",
          ])}
          {select("condition", ["new", "like-new", "used", "refurbished"])}
          <input
            name="location"
            required
            defaultValue={edit.location}
            placeholder="Location"
            className="field"
          />
          <input
            type="file"
            accept="image/*"
            aria-label="Product photo"
            className="field w-full cursor-pointer file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gray-100 file:px-3 file:py-1 file:font-semibold"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file)
                run(
                  async () =>
                    setImage(
                      (
                        await call("/upload", "POST", {
                          image: await resize(file),
                        })
                      ).url,
                    ),
                  "Photo uploaded",
                );
            }}
          />
          {image && (
            <img
              src={image}
              alt="Preview"
              className="h-32 rounded-xl object-cover"
            />
          )}
          <textarea
            name="description"
            required
            rows={3}
            defaultValue={edit.description}
            placeholder="Description"
            className="field sm:col-span-2"
          />
          <button disabled={busy || !image} className="btn">
            {busy ? "Please wait" : "Save product"}
          </button>
          <button type="button" className="field" onClick={() => setEdit(null)}>
            Cancel
          </button>
        </form>
      )}
      {!rows ? (
        <p>Loading products</p>
      ) : !rows.length ? (
        <p>No products yet.</p>
      ) : (
        rows
          .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
          .map((p) => (
            <div
              key={p._id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/10 bg-white p-3"
            >
              {p.images[0] && (
                <img
                  src={p.images[0]}
                  alt=""
                  loading="lazy"
                  className="size-16 rounded-xl object-cover"
                />
              )}
              <div className="min-w-0 flex-1">
                <b>{p.title}</b>
                <p className="text-sm text-ink/60">
                  ৳ {p.price}, {p.status}
                </p>
              </div>
              {p.status === "active" && (
                <button
                  className="field font-semibold"
                  onClick={() =>
                    run(async () => {
                      await call(`/manage/${p._id}/feature`, "PATCH");
                      await load();
                    }, "Featured setting saved")
                  }
                >
                  {p.isFeatured ? "Unfeature" : "Feature"}
                </button>
              )}
              <button
                className="field font-semibold"
                onClick={() => {
                  open(p);
                  scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Edit
              </button>
              <button
                className="field font-semibold text-red-700"
                onClick={() =>
                  confirm(`Delete ${p.title}?`) &&
                  run(async () => {
                    await call(`/manage/${p._id}`, "DELETE");
                    await load();
                  }, "Product deleted")
                }
              >
                Delete
              </button>
            </div>
          ))
      )}
    </section>
  );
}
