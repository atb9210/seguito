import "server-only";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { contatto } from "@/modules/contatti/schema";
import { messaggio } from "./schema";

// Confronta data e id insieme: due messaggi nello stesso istante non si perdono.
const precedenti = (id: string) =>
  sql`(${messaggio.creatoIl}, ${messaggio.id}) < (select m.creato_il, m.id from messaggio m where m.id = ${id})`;

export const pagina = (contattoId: string, quanti: number, primaDi?: string) =>
  db.select().from(messaggio)
    .where(and(eq(messaggio.contattoId, contattoId), primaDi ? precedenti(primaDi) : undefined))
    .orderBy(desc(messaggio.creatoIl), desc(messaggio.id))
    .limit(quanti);

export const inserisciNota = async (contattoId: string, testo: string) =>
  (await db.insert(messaggio).values({ contattoId, testo, tipo: "nota" }).returning())[0]!;

export const inserisciInviato = async (contattoId: string, testo: string) => {
  const creatoIl = new Date();
  const [righe] = await db.batch([
    db.insert(messaggio).values({ contattoId, testo, tipo: "inviato", stato: "inviato", creatoIl }).returning(),
    db.update(contatto).set({ ultimoMessaggioIl: creatoIl }).where(eq(contatto.id, contattoId)),
  ]);
  return righe[0]!;
};
