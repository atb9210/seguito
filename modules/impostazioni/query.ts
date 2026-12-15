import "server-only";
import { db } from "@/lib/db";
import { impostazione } from "./schema";

export const leggi = async () => (await db.select().from(impostazione).limit(1))[0];

export const salva = (istruzioniAi: string) =>
  db.insert(impostazione).values({ id: 1, istruzioniAi })
    .onConflictDoUpdate({ target: impostazione.id, set: { istruzioniAi } });
