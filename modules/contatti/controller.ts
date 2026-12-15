"use server";
import { azione } from "@/lib/azione";
import { ErroreApp } from "@/lib/risultato";
import { trovaContatto, versoContatto } from "./interno";
import { aggiorna, azzeraNonLetti, elenco, elimina } from "./query";
import { cambioFase, filtroContatti, idContatto, modifica } from "./validazione";

export const elencoContatti = azione(filtroContatti, async ({ fase, cerca }) =>
  (await elenco(fase, cerca)).map(versoContatto));

export const segnaLetta = azione(idContatto, async ({ contattoId }) => {
  const righe = await azzeraNonLetti(contattoId);
  if (!righe.length) throw new ErroreApp("non_trovato");
  return null;
});

export const cambiaFase = azione(cambioFase, async ({ contattoId, fase }) => {
  await aggiorna(contattoId, { fase });
  return trovaContatto(contattoId);
});

export const aggiornaContatto = azione(modifica, async ({ contattoId, nome, valoreCent }) => {
  await aggiorna(contattoId, { nome, valoreCent });
  return trovaContatto(contattoId);
});

export const eliminaContatto = azione(idContatto, async ({ contattoId }) => {
  const righe = await elimina(contattoId);
  if (!righe.length) throw new ErroreApp("non_trovato");
  return null;
});
