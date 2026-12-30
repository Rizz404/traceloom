import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// Development reloads modules; without this every reload would leak a pool.
const cache = globalThis as { pool?: Pool };
const pool = (cache.pool ??= new Pool({ connectionString: process.env.DATABASE_URL }));

export const db = drizzle(pool, { schema });
