"use server";
import { azione } from "@/lib/azione";
import { ErroreApp } from "@/lib/risultato";
import { trovaContatto } from "@/modules/contatti/interno";
import { versoMessaggio } from "./converti";
import { inserisciInviato, inserisciNota, pagina } from "./query";
import { leggi, scrivi } from "./validazione";

const PER_PAGINA = 50;

export const leggiChat = azione(leggi, async ({ contattoId, primaDi }) => {
  const contatto = await trovaContatto(contattoId);
  const righe = await pagina(contattoId, PER_PAGINA + 1, primaDi);
  const messaggi = righe.slice(0, PER_PAGINA).reverse().map(versoMessaggio);
  return { contatto, messaggi, altri: righe.length > PER_PAGINA };
});

// shortcut: invio simulato, salva e basta. L'invio vero arriva con il modulo WhatsApp (passo 5)
export const inviaMessaggio = azione(scrivi, async ({ contattoId, testo }) => {
  const { rispostaEntro } = await trovaContatto(contattoId);
  if (!rispostaEntro || new Date(rispostaEntro) <= new Date()) throw new ErroreApp("finestra_chiusa");
  return versoMessaggio(await inserisciInviato(contattoId, testo));
});

export const aggiungiNota = azione(scrivi, async ({ contattoId, testo }) => {
  await trovaContatto(contattoId);
  return versoMessaggio(await inserisciNota(contattoId, testo));
});
