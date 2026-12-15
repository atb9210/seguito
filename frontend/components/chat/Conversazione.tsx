// Conversazione aperta: header, messaggi, campo di scrittura.
"use client";
import { euro, finestraChiusa, nomeMostrato } from "@/frontend/lib/tempo";
import { useChat } from "@/frontend/lib/use-chat";
import type { Contatto } from "@/lib/contratto";
import BollaMessaggio from "./BollaMessaggio";
import CampoScrittura from "./CampoScrittura";
import { MessaggiPrecedenti } from "./MessaggiPrecedenti";
import { Avatar } from "../comuni/Avatar";
import { ErroreRete } from "../comuni/ErroreRete";
import { EtichettaFase } from "../comuni/EtichettaFase";
import { Icona } from "../comuni/Icona";

export default function Conversazione({ contatto, onIndietro }: { contatto: Contatto; onIndietro: () => void }) {
  const { caricata, messaggi, altri, scollegato, caricaPrecedenti } = useChat(contatto.id);
  const chiusa = finestraChiusa(contatto.rispostaEntro);
  return (
    <section className="flex h-full flex-col bg-chat">
      <header className="flex items-center gap-2 border-b bg-white py-2 pr-3 pl-1 md:px-6">
        <button onClick={onIndietro} className="flex items-center justify-center md:hidden" aria-label="Torna all'elenco"><Icona nome="indietro" className="size-6" /></button>
        <Avatar nome={contatto.nome} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{nomeMostrato(contatto)}</p>
          <p className="mt-0.5 flex items-center gap-2 text-sm">
            <EtichettaFase fase={contatto.fase} />
            {contatto.valoreCent !== null && <b className="font-semibold tabular-nums">{euro(contatto.valoreCent)}</b>}
            {contatto.nome && <span className={`truncate text-tenue ${chiusa ? "max-sm:hidden" : ""}`}>{contatto.telefono}</span>}
          </p>
        </div>
        {chiusa && <span className="flex shrink-0 items-center gap-1 rounded-md bg-avviso-tenue px-2 py-1 text-xs font-medium text-avviso"><Icona nome="orologio" className="size-4" />24h chiusa</span>}
      </header>
      {scollegato && !caricata && <ErroreRete />}
      {/* flex-col-reverse: si apre sull'ultimo messaggio e ci resta */}
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto">
        <div className="mb-auto py-2">
          {!caricata && !scollegato && <p className="p-6 text-center text-sm text-tenue">Carico i messaggi…</p>}
          {altri && <MessaggiPrecedenti carica={caricaPrecedenti} />}
          {messaggi.map((m) => <BollaMessaggio key={m.id} m={m} />)}
        </div>
      </div>
      <CampoScrittura contattoId={contatto.id} chiusa={chiusa} />
    </section>
  );
}
