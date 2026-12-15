// Carica dati-finti.json. Sostituisce solo i contatti finti, quelli con prefisso +39 000.
import { readFileSync } from "node:fs";
import { like } from "drizzle-orm";
import { db } from "@/lib/db";
import type { Contatto, Messaggio } from "@/lib/contratto";
import { contatto } from "@/modules/contatti/schema";
import { salva } from "@/modules/impostazioni/query";
import { messaggio } from "@/modules/messaggi/schema";

type Finti = { impostazioni: { istruzioniAi: string }; adesso: string; contatti: Contatto[]; messaggi: Record<string, Messaggio[]> };
const finti: Finti = JSON.parse(readFileSync("dati-finti.json", "utf8"));

// Le date si spostano a oggi, così le chat recenti restano entro le 24 ore.
const scarto = Date.now() - Date.parse(finti.adesso);
const sposta = (iso: string) => new Date(Date.parse(iso) + scarto);

await db.delete(contatto).where(like(contatto.telefono, "+39 000 %"));
for (const { id, nome, telefono, fase, valoreCent, nonLetti, ultimoMessaggio } of finti.contatti) {
  const messaggi = finti.messaggi[id] ?? [];
  const ricevuto = messaggi.findLast((m) => m.tipo === "ricevuto");
  await db.insert(contatto).values({
    id, nome, telefono, fase, valoreCent, nonLetti,
    ultimoMessaggioIl: ultimoMessaggio && sposta(ultimoMessaggio.data),
    ultimoRicevutoIl: ricevuto && sposta(ricevuto.data),
  });
  await db.insert(messaggio).values(
    messaggi.map(({ data, ...m }) => ({ ...m, contattoId: id, creatoIl: sposta(data) })),
  );
}
await salva(finti.impostazioni.istruzioniAi);
console.log(`Caricati ${finti.contatti.length} contatti finti.`);
