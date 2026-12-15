// Schermata Impostazioni: istruzioni AI, notifiche, account.
"use client";
import { useEffect, useState } from "react";
import { leggiImpostazioni } from "@/lib/contratto";
import type { Impostazioni } from "@/lib/contratto";
import { Guscio } from "@/frontend/components/comuni/Guscio";
import SezioneAccount from "@/frontend/components/impostazioni/SezioneAccount";
import SezioneIstruzioniAI from "@/frontend/components/impostazioni/SezioneIstruzioniAI";
import SezioneNotifiche from "@/frontend/components/impostazioni/SezioneNotifiche";

export default function PaginaImpostazioni() {
  const [impostazioni, setImpostazioni] = useState<Impostazioni | null>(null);
  const [errore, setErrore] = useState(false);

  useEffect(() => {
    leggiImpostazioni().then((r) => {
      if (r.ok) setImpostazioni(r.dati); else setErrore(true);
    }).catch(() => setErrore(true));
  }, []);

  return (
    <Guscio>
      <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-8">
        <h1 className="pb-4 text-xl font-bold tracking-tight">Impostazioni</h1>
        {errore && <p className="rounded-lg bg-pericolo-tenue p-3 text-sm text-pericolo">Errore di rete: controlla la connessione e ricarica la pagina.</p>}
        {!impostazioni && !errore && <p className="text-sm text-tenue">Carico le impostazioni…</p>}
        {impostazioni && (
          <div className="max-w-4xl divide-y rounded-xl border bg-white">
            <SezioneIstruzioniAI iniziale={impostazioni.istruzioniAi} />
            <SezioneNotifiche />
            <SezioneAccount />
          </div>
        )}
      </div>
    </Guscio>
  );
}
