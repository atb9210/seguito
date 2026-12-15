// Campo di scrittura: bozza AI modificabile, invia solo la persona.
// Finestra 24h chiusa → invio bloccato, note ancora possibili.
"use client";
import { useState } from "react";
import { leggiBozza, salvaBozza } from "@/frontend/lib/bozza";
import { esito, useAzione } from "@/frontend/lib/use-azione";
import { aggiornaTutto } from "@/frontend/lib/use-dati";
import { aggiungiNota, inviaMessaggio } from "@/lib/contratto";
import { Icona } from "../comuni/Icona";

export default function CampoScrittura({ contattoId, chiusa }: { contattoId: string; chiusa: boolean }) {
  const [testo, setTesto] = useState(() => leggiBozza(contattoId));
  const { occupato, errore: avviso, setErrore: setAvviso, esegui } = useAzione();
  const fermo = occupato || !testo.trim();

  function scrivi(nuovo: string) {
    setTesto(nuovo); setAvviso(""); salvaBozza(contattoId, nuovo);
  }
  const salva = (azione: typeof inviaMessaggio) => esegui(async () => {
    const r = await azione({ contattoId, testo }).catch(() => null);
    aggiornaTutto();
    if (!r) return "Connessione persa: controlla la chat prima di riprovare.";
    if (r.ok) scrivi("");
    return esito(r);
  });
  return (
    <div className="border-t bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:px-6">
      {chiusa && <p className="mb-2 flex gap-2 rounded-lg bg-avviso-tenue px-3 py-2 text-sm text-avviso"><Icona nome="orologio" />Finestra di 24 ore chiusa: non puoi scrivere al cliente, ma puoi aggiungere una nota interna.</p>}
      {avviso && <p role="alert" className="mb-2 rounded-lg bg-pericolo-tenue px-3 py-2 text-sm text-pericolo">{avviso}</p>}
      <div className="flex items-end gap-2">
        <textarea value={testo} onChange={(e) => scrivi(e.target.value)} readOnly={occupato} rows={1} maxLength={4096}
          aria-label={chiusa ? "Scrivi una nota interna" : "Scrivi un messaggio"} placeholder={chiusa ? "Scrivi una nota interna…" : "Scrivi un messaggio…"}
          className="campo field-sizing-content max-h-40 resize-none" />
        {!chiusa && <button onClick={() => salva(inviaMessaggio)} disabled={fermo}
          className="pulsante pulsante-pieno shrink-0">{occupato ? "Salvo…" : <><Icona nome="invia" />Invia</>}</button>}
      </div>
      <div className="mt-1 flex items-center gap-1">
        <button onClick={() => salva(aggiungiNota)} disabled={fermo}
          className={`pulsante ${chiusa ? "" : "border-transparent px-2"}`}><Icona nome="nota" />Nota</button>
        <button disabled title="In arrivo"
          className="pulsante border-transparent px-2 font-normal"><Icona nome="suggerisci" />Suggerisci risposta</button>
      </div>
    </div>
  );
}
