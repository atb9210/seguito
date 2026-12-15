// Istruzioni per l'AI: testo libero, salvato con Salva.
"use client";
import { useState } from "react";
import { esito, useAzione } from "@/frontend/lib/use-azione";
import { salvaImpostazioni } from "@/lib/contratto";

export default function SezioneIstruzioniAI({ iniziale }: { iniziale: string }) {
  const [testo, setTesto] = useState(iniziale);
  const [msg, setMsg] = useState("");
  const { occupato: salvataggio, errore, esegui } = useAzione();

  async function salva() {
    setMsg("");
    if (await esegui(async () => esito(await salvaImpostazioni({ istruzioniAi: testo })))) setMsg("Istruzioni salvate.");
  }

  return (
    <section className="p-4 md:grid md:grid-cols-[16rem_1fr] md:gap-8 md:p-6">
      <div>
        <h2 className="font-semibold">Istruzioni per l'AI</h2>
        <p className="mt-1 text-sm text-tenue">L'AI segue queste istruzioni quando propone le risposte.</p>
      </div>
      <div className="mt-3 md:mt-0">
      <textarea value={testo} onChange={(e) => { setTesto(e.target.value); setMsg(""); }} rows={4} maxLength={4000}
        aria-label="Istruzioni per l'AI" className="campo block" />
      <button onClick={salva} disabled={salvataggio}
        className="pulsante pulsante-pieno mt-3">{salvataggio ? "Salvo…" : "Salva istruzioni"}</button>
      {msg && <p role="status" className="mt-2 text-sm text-marca">{msg}</p>}
      {errore && <p role="alert" className="mt-2 text-sm text-pericolo">{errore}</p>}
      </div>
    </section>
  );
}
