// Eliminazione in due passi, lontana dalle azioni di tutti i giorni.
import { useState } from "react";

type Dati = { nome: string; occupato: boolean; onElimina: () => void };

export function EliminaCliente({ nome, occupato, onElimina }: Dati) {
  const [conferma, setConferma] = useState(false);
  if (!conferma) return (
    <div className="mt-10 border-t pt-3">
      <button onClick={() => setConferma(true)} className="-ml-2 rounded-lg px-2 text-sm text-pericolo hover:bg-pericolo-tenue">Elimina cliente</button>
    </div>
  );
  return (
    <div className="mt-10 rounded-xl bg-pericolo-tenue p-4 text-sm text-pericolo">
      <p className="font-semibold wrap-anywhere">Eliminare {nome}?</p>
      <p className="mt-1">Si eliminano anche i suoi messaggi. Non si può annullare.</p>
      <div className="mt-4 flex gap-2">
        <button onClick={onElimina} disabled={occupato}
          className="pulsante flex-1 border-transparent bg-pericolo text-white hover:not-disabled:bg-red-900 sm:flex-none">{occupato ? "Elimino…" : "Sì, elimina"}</button>
        <button onClick={() => setConferma(false)} className="pulsante flex-1 text-inchiostro sm:flex-none">Annulla</button>
      </div>
    </div>
  );
}
