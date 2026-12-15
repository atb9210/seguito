// Desktop: area di destra finché non si sceglie una voce dall'elenco.
import { Icona, type NomeIcona } from "./Icona";

export const Invito = ({ icona, testo }: { icona: NomeIcona; testo: string }) => (
  <div className="hidden h-full flex-col items-center justify-center gap-3 p-8 text-tenue md:flex">
    <Icona nome={icona} className="size-8" />
    <p className="text-sm">{testo}</p>
  </div>
);
