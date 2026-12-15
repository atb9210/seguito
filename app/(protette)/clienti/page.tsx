// Schermata Clienti: ricerca, filtro fase, scheda con cambio fase ed elimina.
// Mobile: elenco, poi scheda. Desktop: affiancate.
"use client";
import { useState } from "react";
import { Attesa } from "@/frontend/components/comuni/Attesa";
import { Cerca } from "@/frontend/components/comuni/Cerca";
import { ClienteAssente } from "@/frontend/components/comuni/ClienteAssente";
import { ErroreRete } from "@/frontend/components/comuni/ErroreRete";
import { Guscio } from "@/frontend/components/comuni/Guscio";
import { Invito } from "@/frontend/components/comuni/Invito";
import FiltroFase from "@/frontend/components/clienti/FiltroFase";
import RigaCliente from "@/frontend/components/clienti/RigaCliente";
import SchedaCliente from "@/frontend/components/clienti/SchedaCliente";
import { filtra } from "@/frontend/lib/filtra";
import { aggiornaTutto, useDati } from "@/frontend/lib/use-dati";
import { useScelta } from "@/frontend/lib/use-scelta";
import type { Contatto } from "@/lib/contratto";

export default function PaginaClienti() {
  const { dati: contatti, scollegato } = useDati<Contatto[]>("/api/contatti");
  const [cerca, setCerca] = useState("");
  const [fase, setFase] = useState("");
  const [attivoId, scegli] = useScelta();
  const [avviso, setAvviso] = useState("");
  const filtrati = filtra(contatti ?? [], cerca, fase);
  const attivo = contatti?.find((c) => c.id === attivoId);

  function apri(id: string) {
    scegli(id); setAvviso("");
  }

  function rimuovi() {
    scegli(null); setAvviso("Cliente eliminato."); aggiornaTutto();
  }

  return (
    <Guscio>
      {scollegato && <ErroreRete />}
      {!contatti && !scollegato && <Attesa testo="Carico i clienti…" />}
      {contatti && (
        <div className="flex min-h-0 flex-1">
          <div className={`w-full flex-col bg-white md:flex md:w-72 lg:w-90 md:shrink-0 md:border-r ${attivoId ? "hidden md:flex" : "flex"}`}>
            <header className="px-4 pt-4">
              <h1 className="text-xl font-bold tracking-tight">Clienti</h1>
              <Cerca valore={cerca} onCambia={setCerca} etichetta="Cerca cliente" />
            </header>
            <FiltroFase contatti={contatti} fase={fase} onCambia={setFase} />
            {avviso && <p role="status" className="mx-4 mb-2 rounded-lg bg-marca-tenue px-3 py-2 text-sm text-marca-scura">{avviso}</p>}
            {filtrati.length === 0 ? (
              <p className="p-6 text-center text-sm text-tenue">Nessun cliente. {cerca || fase ? "Prova a togliere un filtro." : ""}</p>
            ) : (
              <ul className="flex-1 overflow-y-auto">
                {filtrati.map((c) => (<RigaCliente key={c.id} contatto={c} attivo={c.id === attivoId} onScegli={apri} />))}
              </ul>
            )}
          </div>
          <div className={`min-w-0 flex-1 ${attivoId ? "block" : "hidden md:block"}`}>
            {attivo ? (
              <SchedaCliente key={attivo.id} contatto={attivo} onElimina={rimuovi} onChiudi={() => scegli(null)} />
            ) : attivoId ? (
              <ClienteAssente onIndietro={() => scegli(null)} />
            ) : (
              <Invito icona="clienti" testo="Scegli un cliente per vedere la scheda." />
            )}
          </div>
        </div>
      )}
    </Guscio>
  );
}
