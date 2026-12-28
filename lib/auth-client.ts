import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import type { auth } from "./auth";
export const authClient = createAuthClient({ plugins: [jwtClient(), inferAdditionalFields<typeof auth>()] });

export async function call(path: string, method = "GET", body?: object) {
  const { data } = await authClient.token();
  const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    method, headers: { Authorization: `Bearer ${data?.token}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const json = await r.json();
  if (!r.ok) throw new Error(json.message);
  return json;
}
