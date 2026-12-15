// La fase ha lo stesso colore in tutte le schermate.
import type { Fase } from "@/lib/contratto";

const COLORE: Record<Fase, string> = {
  nuovo: "bg-blue-100 text-blue-800",
  trattativa: "bg-amber-100 text-amber-900",
  vinto: "bg-green-100 text-green-800",
  perso: "bg-gray-200 text-gray-700",
};

export const EtichettaFase = ({ fase }: { fase: Fase }) => (
  <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-xs font-medium capitalize ${COLORE[fase]}`}>{fase}</span>
);
