import { useState } from "react";

// Carica i messaggi più vecchi senza spostare quello che si sta leggendo.
export function MessaggiPrecedenti({ carica }: { carica: () => Promise<boolean> }) {
  const [stato, setStato] = useState<"fermo" | "attesa" | "errore">("fermo");
  const premi = async () => {
    setStato("attesa");
    setStato((await carica()) ? "fermo" : "errore");
  };
  return (
    // overflow-anchor: senza, il browser resta fermo sul pulsante invece che sul messaggio letto
    <button onClick={premi} disabled={stato === "attesa"}
      className="pulsante mx-auto flex [overflow-anchor:none]">
      {stato === "errore" ? "Non caricati, riprova" : stato === "attesa" ? "Carico…" : "Messaggi precedenti"}
    </button>
  );
}
