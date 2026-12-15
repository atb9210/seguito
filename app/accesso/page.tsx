// Schermata Accesso: email + password, poi codice 2FA a 6 cifre o codice di recupero.
"use client";
import { useState } from "react";
import Codice2FA from "@/frontend/components/accesso/Codice2FA";
import CodiceRecupero from "@/frontend/components/accesso/CodiceRecupero";
import ModuloAccesso from "@/frontend/components/accesso/ModuloAccesso";
import { Pannello } from "@/frontend/components/accesso/Pannello";

export default function PaginaAccesso() {
  const [passo, setPasso] = useState<"login" | "codice" | "recupero">("login");

  return (
    <Pannello titolo="Seguito" testo="Accedi per gestire le chat dei clienti.">
      {passo === "login" && <ModuloAccesso onCodice={() => setPasso("codice")} />}
      {passo === "codice" && <Codice2FA onIndietro={() => setPasso("login")} onRecupero={() => setPasso("recupero")} />}
      {passo === "recupero" && <CodiceRecupero onIndietro={() => setPasso("codice")} />}
      <p className="mt-6 text-xs text-tenue">Versione dimostrativa con dati finti.</p>
    </Pannello>
  );
}
