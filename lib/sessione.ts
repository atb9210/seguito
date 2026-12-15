import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export const sessione = async () => auth.api.getSession({ headers: await headers() });

// Utente valido solo con 2FA attiva.
export const utente = async () => {
  const s = await sessione();
  return s?.user.twoFactorEnabled ? s.user : null;
};

// Per le pagine: chi non può entrare va al passo che gli manca.
export const richiediUtente = async () => {
  const s = await sessione();
  if (!s) redirect("/accesso");
  if (!s.user.twoFactorEnabled) redirect("/attiva-2fa");
  return s.user;
};
