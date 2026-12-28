import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const db = new MongoClient(process.env.MONGODB_URI!).db("bechedaw");
export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! } },
  user: { modelName: "users", additionalFields: {
    role: { type: "string", input: false, required: false },
    sellerStatus: { type: "string", input: false, required: false },
    wantsToSell: { type: "boolean", required: false },
  } },
  hooks: { before: createAuthMiddleware(async (ctx) => {
    if (ctx.path === "/sign-up/email" && !/(?=.*[a-z])(?=.*[A-Z])/.test(ctx.body?.password ?? ""))
      throw new APIError("BAD_REQUEST", { message: "Password needs an uppercase and a lowercase letter." });
  }) },
  databaseHooks: { user: { create: { before: async (user) => {
    const sell = (user as { wantsToSell?: boolean }).wantsToSell;
    return { data: { ...user, role: sell ? "seller" : "user", sellerStatus: sell ? "pending" : null } };
  } } } },
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ id: user.id }) } })],
});
