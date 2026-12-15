"use server";
import { azione } from "@/lib/azione";
import { leggi, salva } from "./query";
import type { Impostazioni } from "./tipi";
import { nessunInput, salvataggio } from "./validazione";

// shortcut: notifiche sempre spente, cambia con il modulo notifiche (passo 5)
export const leggiImpostazioni = azione(nessunInput, async (): Promise<Impostazioni> => ({
  istruzioniAi: (await leggi())?.istruzioniAi ?? "",
  notificheAttive: false,
}));

export const salvaImpostazioni = azione(salvataggio, async ({ istruzioniAi }) => {
  await salva(istruzioniAi);
  return null;
});
