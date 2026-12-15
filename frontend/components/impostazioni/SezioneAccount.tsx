// Account: stato della 2FA, esci.
"use client";
import { erroreAccesso } from "@/frontend/lib/errore-accesso";
import { useAzione } from "@/frontend/lib/use-azione";
import { authClient } from "@/lib/auth-client";
import { Icona } from "../comuni/Icona";

export default function SezioneAccount() {
  const { occupato, errore, esegui } = useAzione();
  const { data } = authClient.useSession();
  const esci = () => esegui(async () => {
    const { error } = await authClient.signOut();
    if (error) return erroreAccesso(error.status, "Non riesco a uscire. Riprova.");
    sessionStorage.clear(); // le bozze contengono testo per i clienti
    location.assign("/accesso");
    return null;
  });

  return (
    <section className="flex flex-wrap items-end justify-between gap-4 p-4 md:p-6">
      <div>
        <h2 className="font-semibold">Account</h2>
        {data?.user.twoFactorEnabled
          ? <p className="mt-2 flex items-center gap-1 text-sm">Verifica in due passaggi: <b className="font-semibold text-marca">attiva</b><Icona nome="spunta" className="size-4 text-marca" /></p>
          : data && <p className="mt-1 text-sm text-tenue">Accesso demo condiviso, senza codice 2FA.</p>}
      </div>
      <button onClick={esci} disabled={occupato}
        className="pulsante w-full sm:w-auto">{occupato ? "Esco…" : "Esci dall'account"}</button>
      {errore && <p role="alert" className="w-full text-sm text-pericolo">{errore}</p>}
    </section>
  );
}
