import { Icona } from "./Icona";

export const ErroreRete = () => (
  <p role="alert" className="flex items-center gap-2 bg-pericolo-tenue px-4 py-3 text-sm text-pericolo">
    <Icona nome="attenzione" />Errore di rete: controlla la connessione. Riprovo da solo.
  </p>
);
