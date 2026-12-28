import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

const DEFAULT_SQLITE_URL = "file:./data/syllvix.db";
const dbUrl = process.env.DATABASE_URL || DEFAULT_SQLITE_URL;

function ensureSqliteDirectory(url: string) {
  if (!url.startsWith("file:")) return;
  const rawPath = url.replace(/^file:/, "");
  const resolved = path.resolve(process.cwd(), rawPath);
  const dir = path.dirname(resolved);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __syllvixLibsqlClient: Client | undefined;
}

export function getDb() {
  ensureSqliteDirectory(dbUrl);

  const client =
    globalThis.__syllvixLibsqlClient ??
    createClient({
      url: dbUrl,
    });

  if (process.env.NODE_ENV !== "production") {
    globalThis.__syllvixLibsqlClient = client;
  }

  return drizzle(client, { schema });
}

export const db = getDb();
export const activeDatabaseUrl = dbUrl;
export { schema };
