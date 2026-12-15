import "server-only";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { messaggio } from "@/modules/messaggi/schema";
import { contatto } from "./schema";
import type { Fase } from "./tipi";

const idUltimo = sql`(select m.id from messaggio m
  where m.contatto_id = ${contatto.id} and m.tipo <> 'nota'
  order by m.creato_il desc, m.id desc limit 1)`;

const conUltimo = () =>
  db.select().from(contatto).leftJoin(messaggio, eq(messaggio.id, idUltimo));

export type Riga = Awaited<ReturnType<typeof conUltimo>>[number];

const contiene = (cerca: string) =>
  sql`instr(lower(coalesce(${contatto.nome}, '') || ' ' || ${contatto.telefono}), ${cerca.toLowerCase()}) > 0`;

// shortcut: al massimo 200 contatti, aggiungere le pagine quando l'elenco cresce
export const elenco = (fase?: Fase, cerca?: string) =>
  conUltimo()
    .where(and(fase && eq(contatto.fase, fase), cerca ? contiene(cerca) : undefined))
    .orderBy(desc(contatto.ultimoMessaggioIl))
    .limit(200);

export const perId = async (id: string) =>
  (await conUltimo().where(eq(contatto.id, id)))[0];

export const azzeraNonLetti = (id: string) =>
  db.update(contatto).set({ nonLetti: 0 }).where(eq(contatto.id, id)).returning({ id: contatto.id });

type Modificabili = Partial<Pick<typeof contatto.$inferInsert, "fase" | "nome" | "valoreCent">>;

export const aggiorna = (id: string, valori: Modificabili) =>
  db.update(contatto).set(valori).where(eq(contatto.id, id));

// I messaggi si eliminano da soli: "on delete cascade" nello schema.
export const elimina = (id: string) =>
  db.delete(contatto).where(eq(contatto.id, id)).returning({ id: contatto.id });
