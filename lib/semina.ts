import "server-only";
import { inArray, like } from "drizzle-orm";
import finti from "@/dati-finti.json";
import type { Contatto, Messaggio } from "@/lib/contratto";
import { contatto } from "@/modules/contatti/schema";
import { impostazione } from "@/modules/impostazioni/schema";
import { messaggio } from "@/modules/messaggi/schema";
import { db } from "./db";

const contatti = finti.contatti as Contatto[];
const perContatto = finti.messaggi as Record<string, Messaggio[]>;
const daSostituire = like(contatto.telefono, "+39 000 %"); // solo i contatti finti

// Tutto in un colpo: chi sta usando l'app non vede mai l'elenco vuoto.
export const semina = async () => {
  // Le date si spostano a oggi, così le chat recenti restano entro le 24 ore.
  const scarto = Date.now() - Date.parse(finti.adesso);
  const sposta = (iso: string) => new Date(Date.parse(iso) + scarto);
  const istruzioniAi = finti.impostazioni.istruzioniAi;

  await db.batch([
    db.delete(messaggio).where(inArray(messaggio.contattoId, db.select({ id: contatto.id }).from(contatto).where(daSostituire))),
    db.delete(contatto).where(daSostituire),
    db.insert(contatto).values(contatti.map(({ id, nome, telefono, fase, valoreCent, nonLetti, ultimoMessaggio }) => {
      const ricevuto = perContatto[id]?.findLast((m) => m.tipo === "ricevuto");
      return {
        id, nome, telefono, fase, valoreCent, nonLetti,
        ultimoMessaggioIl: ultimoMessaggio && sposta(ultimoMessaggio.data),
        ultimoRicevutoIl: ricevuto && sposta(ricevuto.data),
      };
    })),
    db.insert(messaggio).values(contatti.flatMap(({ id }) =>
      (perContatto[id] ?? []).map(({ data, ...m }) => ({ ...m, contattoId: id, creatoIl: sposta(data) })))),
    db.insert(impostazione).values({ id: 1, istruzioniAi })
      .onConflictDoUpdate({ target: impostazione.id, set: { istruzioniAi } }),
  ]);
  return contatti.length;
};
