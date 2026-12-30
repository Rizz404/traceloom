import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { expect, it } from "vitest";
import * as schema from "@/db/schema";

it("migrates an empty database and deletes everything a user owns", async () => {
  const db = drizzle({ schema });
  await migrate(db, { migrationsFolder: "drizzle" });
  const auth = betterAuth({
    baseURL: "http://localhost:3000",
    secret: "only-for-tests-only-for-tests-only-for-tests",
    database: drizzleAdapter(db, { provider: "pg", schema }),
  });
  const { internalAdapter } = await auth.$context;

  const user = await internalAdapter.createUser(
    { name: "A", email: "a@example.com", emailVerified: true },
    { method: "oauth", oauth: { providerId: "github" } },
  );
  await internalAdapter.createSession(user.id);
  await internalAdapter.linkAccount({ userId: user.id, providerId: "github", accountId: "1" });
  await db.insert(schema.userSettings).values({ userId: user.id });

  const owned = [schema.session, schema.account, schema.userSettings];
  for (const table of owned) expect(await db.$count(table)).toBe(1);
  await db.delete(schema.user);
  for (const table of owned) expect(await db.$count(table)).toBe(0);
});
