// Una bolla: ricevuta (bianca), inviata (verde), nota interna (gialla).
import { ETICHETTA_ALLEGATO, oraBreve } from "@/frontend/lib/tempo";
import type { Messaggio } from "@/lib/contratto";
import { Icona, type NomeIcona } from "../comuni/Icona";

const STATO: Record<string, { icona: NomeIcona; testo: string }> = {
  in_invio: { icona: "orologio", testo: "In invio…" },
  inviato: { icona: "spunta", testo: "Inviato" },
  consegnato: { icona: "doppia", testo: "Consegnato" },
  letto: { icona: "doppia", testo: "Letto" },
  errore: { icona: "attenzione", testo: "Non inviato" },
};

export default function BollaMessaggio({ m }: { m: Messaggio }) {
  if (m.tipo === "nota") {
    return (
      <div className="mx-3 my-2 rounded-lg border border-amber-300 bg-avviso-tenue px-3 py-2 text-sm text-avviso md:mx-6">
        <p className="flex items-center gap-1 text-xs font-semibold"><Icona nome="nota" className="size-4" />Nota interna — solo noi la vediamo</p>
        <p className="mt-1 text-inchiostro wrap-anywhere whitespace-pre-wrap">{m.testo}</p>
        <p className="text-right text-xs tabular-nums">{oraBreve(m.data)}</p>
      </div>
    );
  }
  const inviato = m.tipo === "inviato";
  const stato = inviato && m.stato ? STATO[m.stato] : undefined;
  return (
    <div className={`mx-3 my-1 flex md:mx-6 ${inviato ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[82%] rounded-2xl px-3 py-2 text-[0.9375rem] leading-snug md:max-w-[34rem] ${inviato ? "rounded-br-md bg-[#cfeed9]" : "rounded-bl-md bg-white"} ${m.stato === "errore" ? "border-2 border-pericolo" : ""}`}>
        {m.allegato && <p className="flex items-center gap-1.5 font-medium"><Icona nome={m.allegato} />{ETICHETTA_ALLEGATO[m.allegato]}</p>}
        {m.testo && <p className="wrap-anywhere whitespace-pre-wrap">{m.testo}</p>}
        <p className={`mt-1 flex items-center justify-end gap-1 text-xs tabular-nums ${m.stato === "errore" ? "font-semibold text-pericolo" : "text-tenue"}`}>
          {oraBreve(m.data)}{stato && <><Icona nome={stato.icona} className="size-4" />{stato.testo}</>}
        </p>
        {m.stato === "errore" && <p className="text-xs font-semibold text-pericolo">Riprova a inviarlo: il messaggio non è partito.</p>}
      </div>
    </div>
  );
}
