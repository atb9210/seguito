import type { Errore, Risultato } from "@/lib/contratto";
import { useRef, useState } from "react";

const AVVISI: Partial<Record<Errore, string>> = {
  non_autorizzato: "Sessione scaduta: accedi di nuovo.",
  non_trovato: "Questo cliente non esiste più.",
  finestra_chiusa: "Finestra chiusa: sono passate più di 24 ore dall'ultimo messaggio del cliente.",
  dati_non_validi: "Dati non validi: controlla e riprova.",
  troppe_richieste: "Troppe richieste: aspetta un momento e riprova.",
};

/** Da Risultato a testo d'errore (null se è andato bene). */
export const esito = (r: Risultato<unknown>) => (r.ok ? null : (AVVISI[r.errore] ?? "Non riuscito, riprova."));

/** Un'azione alla volta: blocca il doppio tocco, tiene l'attesa e l'errore (anche rete assente). */
export function useAzione() {
  const [occupato, setOccupato] = useState(false);
  const [errore, setErrore] = useState("");
  const blocco = useRef(false); // subito, prima del nuovo disegno

  /** `f` restituisce il testo d'errore o null. Risponde true se è andata bene. */
  const esegui = async (f: () => Promise<string | null>) => {
    if (blocco.current) return false;
    blocco.current = true;
    setOccupato(true);
    setErrore("");
    const e = await f().catch(() => "Connessione assente: riprova tra poco.");
    setErrore(e ?? "");
    blocco.current = false;
    setOccupato(false);
    return !e;
  };

  return { occupato, errore, setErrore, esegui };
}
