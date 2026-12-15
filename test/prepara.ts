import { rmSync } from "node:fs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";

const file = "/tmp/seguito-test.db";

export default async function prepara() {
  for (const fine of ["", "-wal", "-shm"]) rmSync(file + fine, { force: true });
  await migrate(drizzle(createClient({ url: `file:${file}` })), { migrationsFolder: "./migrazioni" });
}
