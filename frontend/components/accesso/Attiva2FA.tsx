// Primo accesso: conferma la password, mostra chiave e codici di recupero, poi verifica il codice.
"use client";
import { useState, type FormEvent } from "react";
import { erroreAccesso } from "@/frontend/lib/errore-accesso";
import { useAzione } from "@/frontend/lib/use-azione";
import { authClient } from "@/lib/auth-client";
import Codice2FA from "./Codice2FA";

const codice = "mt-2 block rounded-lg bg-fondo p-3 text-sm leading-6 wrap-anywhere";

export default function Attiva2FA() {
  const [password, setPassword] = useState("");
  const [dati, setDati] = useState<{ totpURI: string; backupCodes: string[] }>();
  const { occupato, errore, esegui } = useAzione();

  function prepara(e: FormEvent) {
    e.preventDefault();
    void esegui(async () => {
      const { data, error } = await authClient.twoFactor.enable({ password });
      if (error) return erroreAccesso(error.status, "Password non corretta.");
      if (!("totpURI" in data)) return "Non riuscito, riprova.";
      setDati(data);
      return null;
    });
  }

  if (dati) return (
    <>
      <p className="text-sm">1. <a href={dati.totpURI}
        className="font-semibold text-marca underline underline-offset-4">Apri la tua app dei codici</a> oppure inserisci questa chiave:</p>
      <code className={codice}>{new URL(dati.totpURI).searchParams.get("secret")}</code>
      <p className="mt-5 text-sm">2. Salva questi codici di recupero nel gestore di password. Servono se perdi il telefono:</p>
      <code className={`${codice} mb-5`}>{dati.backupCodes.join("  ")}</code>
      <Codice2FA onIndietro={() => setDati(undefined)} />
    </>
  );
  return (
    <form onSubmit={prepara} method="post">
      <label className="block text-sm font-semibold" htmlFor="password">La tua password</label>
      <input id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password" required className="campo mt-1.5" />
      {errore && <p role="alert" className="mt-3 text-sm text-pericolo">{errore}</p>}
      <button disabled={occupato}
        className="pulsante pulsante-pieno mt-5 w-full">{occupato ? "Un momento…" : "Continua"}</button>
    </form>
  );
}
