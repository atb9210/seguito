// Una riga dell'elenco chat. I non letti si riconoscono da ora verde, testo scuro e numero.
import { anteprima, euro, nomeMostrato, oraBreve } from "@/frontend/lib/tempo";
import type { Contatto } from "@/lib/contratto";
import { Avatar } from "../comuni/Avatar";
import { EtichettaFase } from "../comuni/EtichettaFase";
import { Icona } from "../comuni/Icona";

type Dati = { contatto: Contatto; attiva: boolean; onScegli: (id: string) => void };

export function RigaChat({ contatto: c, attiva, onScegli }: Dati) {
  const nuovi = c.nonLetti > 0;
  const ultimo = c.ultimoMessaggio;
  return (
    <li>
      <button onClick={() => onScegli(c.id)} aria-current={attiva || undefined}
        className={`flex w-full gap-3 border-b px-4 py-3 text-left -outline-offset-2 ${attiva ? "bg-marca-tenue" : "hover:bg-fondo"}`}>
        <Avatar nome={c.nome} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className={`truncate ${nuovi ? "font-bold" : "font-medium"}`}>{nomeMostrato(c)}</span>
            <span className={`shrink-0 text-xs tabular-nums ${nuovi ? "font-semibold text-marca" : "text-tenue"}`}>{ultimo ? oraBreve(ultimo.data) : ""}</span>
          </span>
          <span className={`mt-0.5 flex items-center gap-1.5 text-sm ${nuovi ? "font-medium" : "text-tenue"}`}>
            {ultimo?.allegato && <Icona nome={ultimo.allegato} className="size-4" />}
            <span className="min-w-0 flex-1 truncate">{anteprima(ultimo)}</span>
            {nuovi && <span aria-label={`${c.nonLetti} non letti`}
              className="flex h-5 min-w-5 items-center justify-center rounded-full bg-marca px-1.5 text-xs font-bold text-white">{c.nonLetti}</span>}
          </span>
          <span className="mt-1.5 flex items-center gap-2 text-sm">
            <EtichettaFase fase={c.fase} />
            {c.valoreCent !== null && <span className="font-medium tabular-nums">{euro(c.valoreCent)}</span>}
          </span>
        </span>
      </button>
    </li>
  );
}
