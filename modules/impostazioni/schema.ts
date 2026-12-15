import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Una sola riga, con id 1.
export const impostazione = sqliteTable("impostazione", {
  id: integer("id").primaryKey(),
  istruzioniAi: text("istruzioni_ai").notNull().default(""),
});
