// Scheda cliente: dati, cambio fase con un tocco, Apri chat, Elimina.
"use client";
import Link from "next/link";
import { salvaBozza } from "@/frontend/lib/bozza";
import { esito, useAzione } from "@/frontend/lib/use-azione";
import { aggiornaTutto } from "@/frontend/lib/use-dati";
import { cambiaFase, eliminaContatto } from "@/lib/contratto";
import { euro, nomeMostrato } from "@/frontend/lib/tempo";
import type { Contatto, Fase } from "@/lib/contratto";
import { Avatar } from "../comuni/Avatar";
import { Icona } from "../comuni/Icona";
import { EliminaCliente } from "./EliminaCliente";

const FASI: Fase[] = ["nuovo", "trattativa", "vinto", "perso"];

export default function SchedaCliente({ contatto, onElimina, onChiudi }: {
  contatto: Contatto;
  onElimina: () => void;
  onChiudi: () => void;
}) {
  const { occupato, errore, esegui } = useAzione();

  const cambia = (fase: Fase) => esegui(async () => {
    const r = await cambiaFase({ contattoId: contatto.id, fase });
    aggiornaTutto();
    return esito(r);
  });

  const elimina = () => esegui(async () => {
    const r = await eliminaContatto({ contattoId: contatto.id });
    if (r.ok) { salvaBozza(contatto.id, ""); onElimina(); }
    return esito(r);
  });

  return (
    <section className="h-full overflow-y-auto bg-white p-4 md:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3">
          <Avatar nome={contatto.nome} />
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold tracking-tight wrap-anywhere">{nomeMostrato(contatto)}</h2>
            {contatto.nome && <p className="text-sm text-tenue">{contatto.telefono}</p>}
          </div>
          <button onClick={onChiudi} className="-mr-3 flex shrink-0 items-center justify-center self-start rounded-lg text-tenue hover:bg-fondo" aria-label="Chiudi scheda"><Icona nome="chiudi" /></button>
        </div>
        {errore && <p role="alert" className="mt-4 rounded-lg bg-pericolo-tenue p-3 text-sm text-pericolo">{errore}</p>}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <p className="text-sm text-tenue">Valore <b className={`mt-0.5 block ${contatto.valoreCent === null ? "text-base font-normal" : "text-2xl font-bold text-inchiostro tabular-nums"}`}>{euro(contatto.valoreCent)}</b></p>
          <Link href={`/chat?id=${contatto.id}`} className="pulsante pulsante-pieno w-full sm:w-auto"><Icona nome="chat" />Apri chat</Link>
        </div>
        <p className="mt-8 text-sm text-tenue">Fase: un tocco per cambiare</p>
        <div className="mt-2 grid grid-cols-4 gap-1 rounded-xl bg-fondo p-1">
          {FASI.map((f) => (
            <button key={f} aria-pressed={contatto.fase === f} disabled={occupato} onClick={() => cambia(f)}
              className={`rounded-lg text-sm capitalize ${contatto.fase === f ? "bg-marca font-semibold text-white" : "hover:bg-white"}`}>{f}</button>
          ))}
        </div>
        <EliminaCliente nome={nomeMostrato(contatto)} occupato={occupato} onElimina={elimina} />
      </div>
    </section>
  );
}
