import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { env } from "./env";

export const sessione = async () => auth.api.getSession({ headers: await headers() });

// Utente valido solo con 2FA attiva, tranne nella demo pubblica.
export const utente = async () => {
  const s = await sessione();
  return s && (env.DEMO || s.user.twoFactorEnabled) ? s.user : null;
};

// Per le pagine: chi non può entrare va al passo che gli manca.
export const richiediUtente = async () => {
  const s = await sessione();
  if (!s) redirect("/accesso");
  if (!env.DEMO && !s.user.twoFactorEnabled) redirect("/attiva-2fa");
  return s.user;
};
