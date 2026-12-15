import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { FASI } from "./tipi";

const data = (nome: string) => integer(nome, { mode: "timestamp_ms" });

export const contatto = sqliteTable(
  "contatto",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    telefono: text("telefono").notNull().unique(),
    nome: text("nome"),
    fase: text("fase", { enum: FASI }).notNull().default("nuovo"),
    valoreCent: integer("valore_cent"),
    nonLetti: integer("non_letti").notNull().default(0),
    ultimoMessaggioIl: data("ultimo_messaggio_il"),
    ultimoRicevutoIl: data("ultimo_ricevuto_il"),
    creatoIl: data("creato_il").notNull().$defaultFn(() => new Date()),
  },
  (t) => [
    index("contatto_fase_idx").on(t.fase),
    index("contatto_ultimo_messaggio_idx").on(t.ultimoMessaggioIl),
  ],
);
