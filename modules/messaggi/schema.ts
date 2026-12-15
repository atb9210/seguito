import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { contatto } from "@/modules/contatti/schema";
import { ALLEGATI, STATI, TIPI } from "./tipi";

export const messaggio = sqliteTable(
  "messaggio",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    contattoId: text("contatto_id").notNull().references(() => contatto.id, { onDelete: "cascade" }),
    whatsappId: text("whatsapp_id").unique(),
    tipo: text("tipo", { enum: TIPI }).notNull(),
    testo: text("testo").notNull().default(""),
    allegato: text("allegato", { enum: ALLEGATI }),
    stato: text("stato", { enum: STATI }),
    creatoIl: integer("creato_il", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  },
  (t) => [index("messaggio_contatto_data_idx").on(t.contattoId, t.creatoIl)],
);
