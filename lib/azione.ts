import "server-only";
import type { z } from "zod";
import { ErroreApp, type Errore, type Risultato } from "./risultato";
import { utente } from "./sessione";

const no = (errore: Errore) => ({ ok: false, errore }) as const;

// Ogni controller passa da qui: prima la sessione, poi l'input, poi la logica.
export const azione =
  <S extends z.ZodType, T>(schema: S, esegui: (dati: z.output<S>) => Promise<T>) =>
  async (input: z.input<S>): Promise<Risultato<T>> => {
    try {
      if (!(await utente())) return no("non_autorizzato");
      const letto = schema.safeParse(input);
      if (!letto.success) return no("dati_non_validi");
      return { ok: true, dati: await esegui(letto.data) };
    } catch (e) {
      if (e instanceof ErroreApp) return no(e.codice);
      console.error(e);
      return no("servizio_non_disponibile");
    }
  };
