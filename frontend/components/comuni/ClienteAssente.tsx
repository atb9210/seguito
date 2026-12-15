// Il cliente aperto non c'è più, per esempio eliminato da un altro dispositivo.
export const ClienteAssente = ({ onIndietro }: { onIndietro: () => void }) => (
  <div className="flex h-full flex-col items-center justify-center p-8 text-center">
    <p role="alert">Questo cliente non esiste più.</p>
    <button onClick={onIndietro} className="pulsante pulsante-pieno mt-4">Torna all'elenco</button>
  </div>
);
