import type { Errore, Risultato } from "./risultato";

const STATO: Partial<Record<Errore, number>> = {
  non_autorizzato: 401,
  dati_non_validi: 400,
  non_trovato: 404,
};

export const rispondi = (r: Risultato<unknown>) =>
  Response.json(r, {
    status: r.ok ? 200 : (STATO[r.errore] ?? 500),
    headers: { "Cache-Control": "no-store" },
  });
