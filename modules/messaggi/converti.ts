import type { messaggio } from "./schema";
import type { Messaggio } from "./tipi";

// Solo i campi utili alla pagina: whatsappId e contattoId restano sul server.
export const versoMessaggio = (m: typeof messaggio.$inferSelect): Messaggio => ({
  id: m.id,
  tipo: m.tipo,
  testo: m.testo,
  allegato: m.allegato,
  stato: m.stato,
  data: m.creatoIl.toISOString(),
});
