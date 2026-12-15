// Filtro per fase con conteggio: Tutti / Nuovo / Trattativa / Vinto / Perso.
import type { Contatto } from "@/lib/contratto";

const FASI = [
  { valore: "", testo: "Tutti" },
  { valore: "nuovo", testo: "Nuovo" },
  { valore: "trattativa", testo: "Trattativa" },
  { valore: "vinto", testo: "Vinto" },
  { valore: "perso", testo: "Perso" },
] as const;

type Dati = { contatti: Contatto[]; fase: string; onCambia: (f: string) => void; tutti?: string };

// Una riga sola: su schermi molto stretti scorre di lato.
export default function FiltroFase({ contatti, fase, onCambia, tutti = "Tutti" }: Dati) {
  return (
    <div className="flex shrink-0 overflow-x-auto border-b px-3 py-1 [scrollbar-width:none]">
      {FASI.map((f) => {
        const n = f.valore ? contatti.filter((c) => c.fase === f.valore).length : contatti.length;
        const attiva = fase === f.valore;
        return (
          <button key={f.testo} aria-pressed={attiva} onClick={() => onCambia(f.valore)} className="group shrink-0 px-0.5 -outline-offset-2">
            <span className={`block rounded-lg px-2 py-1.5 text-[0.8125rem] whitespace-nowrap ${attiva
              ? "bg-marca-tenue font-semibold text-marca-scura" : "text-tenue group-hover:bg-fondo"}`}>
              {f.valore ? f.testo : tutti} <span className="tabular-nums">{n}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
