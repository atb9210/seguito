import { Icona } from "./Icona";

type Dati = { valore: string; onCambia: (v: string) => void; etichetta: string };

export const Cerca = ({ valore, onCambia, etichetta }: Dati) => (
  <div className="relative mt-3">
    <Icona nome="cerca" className="absolute top-3 left-3 size-5 text-tenue" />
    <input value={valore} onChange={(e) => onCambia(e.target.value)} type="search"
      aria-label={etichetta} placeholder={`${etichetta}…`} className="campo pl-10" />
  </div>
);
