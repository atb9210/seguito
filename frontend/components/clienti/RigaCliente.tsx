// Una riga cliente: nome, telefono, valore, fase. Un tocco apre la scheda.
import { euro, nomeMostrato } from "@/frontend/lib/tempo";
import type { Contatto } from "@/lib/contratto";
import { Avatar } from "../comuni/Avatar";
import { EtichettaFase } from "../comuni/EtichettaFase";

type Dati = { contatto: Contatto; attivo: boolean; onScegli: (id: string) => void };

export default function RigaCliente({ contatto, attivo, onScegli }: Dati) {
  return (
    <li>
      <button onClick={() => onScegli(contatto.id)} aria-current={attivo || undefined}
        className={`flex w-full gap-3 border-b px-4 py-3 text-left -outline-offset-2 ${attivo ? "bg-marca-tenue" : "hover:bg-fondo"}`}>
        <Avatar nome={contatto.nome} />
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className="truncate font-medium">{nomeMostrato(contatto)}</span>
            {contatto.valoreCent !== null && <span className="shrink-0 font-semibold tabular-nums">{euro(contatto.valoreCent)}</span>}
          </span>
          <span className="mt-0.5 flex items-center justify-between gap-2 text-sm text-tenue">
            <span className="truncate">{contatto.nome && contatto.telefono}</span>
            <EtichettaFase fase={contatto.fase} />
          </span>
        </span>
      </button>
    </li>
  );
}
