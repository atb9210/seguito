// Schermata Chat: elenco + conversazione.
// Mobile: due viste (elenco, poi chat). Desktop: affiancate.
"use client";
import { Attesa } from "@/frontend/components/comuni/Attesa";
import { ClienteAssente } from "@/frontend/components/comuni/ClienteAssente";
import { ErroreRete } from "@/frontend/components/comuni/ErroreRete";
import { Guscio } from "@/frontend/components/comuni/Guscio";
import { Invito } from "@/frontend/components/comuni/Invito";
import Conversazione from "@/frontend/components/chat/Conversazione";
import ElencoChat from "@/frontend/components/chat/ElencoChat";
import { useDati } from "@/frontend/lib/use-dati";
import { useScelta } from "@/frontend/lib/use-scelta";
import type { Contatto } from "@/lib/contratto";

export default function PaginaChat() {
  const { dati: contatti, scollegato } = useDati<Contatto[]>("/api/contatti");
  const [attivoId, apri] = useScelta();
  const attivo = contatti?.find((c) => c.id === attivoId);

  return (
    <Guscio senzaBarra={Boolean(attivoId)}>
      {scollegato && <ErroreRete />}
      {!contatti && !scollegato && <Attesa testo="Carico le chat…" />}
      {contatti && (
        <div className="flex min-h-0 flex-1">
          <div className={`w-full md:w-72 lg:w-90 md:shrink-0 md:border-r ${attivoId ? "hidden md:block" : "block"}`}>
            <ElencoChat contatti={contatti} attivoId={attivoId} onScegli={apri} />
          </div>
          <div className={`min-w-0 flex-1 ${attivoId ? "block" : "hidden md:block"}`}>
            {attivo ? (
              <Conversazione key={attivo.id} contatto={attivo} onIndietro={() => apri(null)} />
            ) : attivoId ? (
              <ClienteAssente onIndietro={() => apri(null)} />
            ) : (
              <Invito icona="chat" testo="Scegli una chat a sinistra per iniziare." />
            )}
          </div>
        </div>
      )}
    </Guscio>
  );
}
