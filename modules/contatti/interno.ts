// Funzioni per gli altri moduli: senza controllo di accesso, mai nel contratto.
import "server-only";
import { ErroreApp } from "@/lib/risultato";
import { versoMessaggio } from "@/modules/messaggi/converti";
import { perId, type Riga } from "./query";
import type { Contatto } from "./tipi";

const GIORNO = 24 * 60 * 60 * 1000;

export const versoContatto = ({ contatto: c, messaggio: m }: Riga): Contatto => ({
  id: c.id,
  nome: c.nome,
  telefono: c.telefono,
  fase: c.fase,
  valoreCent: c.valoreCent,
  nonLetti: c.nonLetti,
  ultimoMessaggio: m && versoMessaggio(m),
  rispostaEntro: c.ultimoRicevutoIl && new Date(+c.ultimoRicevutoIl + GIORNO).toISOString(),
});

export const trovaContatto = async (id: string) => {
  const riga = await perId(id);
  if (!riga) throw new ErroreApp("non_trovato");
  return versoContatto(riga);
};
