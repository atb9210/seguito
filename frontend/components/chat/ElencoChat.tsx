// Elenco chat: ricerca, nome o telefono, ultimo messaggio, ora, non letti.
"use client";
import { useState } from "react";
import { filtra } from "@/frontend/lib/filtra";
import type { Contatto } from "@/lib/contratto";
import FiltroFase from "../clienti/FiltroFase";
import { Cerca } from "../comuni/Cerca";
import { RigaChat } from "./RigaChat";

export default function ElencoChat({ contatti, attivoId, onScegli }: { contatti: Contatto[]; attivoId: string | null; onScegli: (id: string) => void }) {
  const [cerca, setCerca] = useState("");
  const [fase, setFase] = useState<string>("");
  const filtrati = filtra(contatti, cerca, fase);
  return (
    <section className="flex h-full flex-col bg-white">
      <header className="px-4 pt-4">
        <h1 className="text-xl font-bold tracking-tight">Seguito</h1>
        <Cerca valore={cerca} onCambia={setCerca} etichetta="Cerca chat" />
      </header>
      <FiltroFase contatti={contatti} fase={fase} onCambia={setFase} tutti="Tutte" />
      {filtrati.length === 0 ? (
        <p className="p-6 text-center text-sm text-tenue">Nessuna chat. {cerca || fase ? "Prova a togliere un filtro." : "Quando arriva un messaggio WhatsApp compare qui."}</p>
      ) : (
        <ul className="flex-1 overflow-y-auto">
          {filtrati.map((c) => (<RigaChat key={c.id} contatto={c} attiva={c.id === attivoId} onScegli={onScegli} />))}
        </ul>
      )}
    </section>
  );
}
