"use client";
import { useEffect, useState } from "react";
import { call } from "../../lib/auth-client";
type Row = { _id: string; title?: string; name?: string; email?: string };
export default function Approvals() {
  const [data, setData] = useState<{ sellers: Row[]; listings: Row[] }>({
    sellers: [],
    listings: [],
  });
  const [msg, setMsg] = useState("");
  const load = () =>
    call("/admin/pending")
      .then(setData)
      .catch((e) => setMsg(e.message));
  useEffect(() => {
    load();
  }, []);
  const decide = (type: string, id: string, approve: boolean) =>
    confirm(approve ? "Approve this?" : "Reject this?") &&
    call(`/admin/${type}/${id}`, "PATCH", { approve })
      .then(load)
      .catch((e) => setMsg(e.message));
  return (
    <div className="space-y-8">
      <p role="alert">{msg}</p>
      {(["sellers", "listings"] as const).map((type) => (
        <section key={type}>
          <h2 className="mb-3 text-xl font-bold capitalize">Pending {type}</h2>
          {!data[type].length ? (
            <p>Nothing waiting.</p>
          ) : (
            data[type].map((r) => (
              <div
                key={r._id}
                className="mb-2 flex flex-wrap items-center gap-2 rounded-2xl border border-ink/10 bg-white p-3"
              >
                <span className="flex-1">
                  {r.title || `${r.name} (${r.email})`}
                </span>
                <button
                  className="btn"
                  onClick={() => decide(type, r._id, true)}
                >
                  Approve
                </button>
                <button
                  className="field"
                  onClick={() => decide(type, r._id, false)}
                >
                  Reject
                </button>
              </div>
            ))
          )}
        </section>
      ))}
    </div>
  );
}
