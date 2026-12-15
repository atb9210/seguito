import "server-only";
import { z } from "zod";

// Se manca una chiave l'app non parte: meglio fermarsi che girare senza protezioni.
export const env = z
  .object({
    DATABASE_URL: z.string().regex(/^(file:\/|libsql:\/\/)/),
    DATABASE_AUTH_TOKEN: z.string().min(1).optional(),
    BETTER_AUTH_SECRET: z.string().min(32),
    BETTER_AUTH_URL: z.url(),
    // Demo pubblica: accesso condiviso senza 2FA. Solo con dati finti.
    DEMO: z.enum(["0", "1"]).default("0").transform((v) => v === "1"),
    CRON_SECRET: z.string().min(32).optional(),
  })
  .refine((e) => e.DATABASE_URL.startsWith("file:") || e.DATABASE_AUTH_TOKEN, "Manca DATABASE_AUTH_TOKEN")
  .parse(process.env);
