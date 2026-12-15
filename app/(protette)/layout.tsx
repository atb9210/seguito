import type { ReactNode } from "react";
import { richiediUtente } from "@/lib/sessione";

// Chat, Clienti e Impostazioni: senza accesso e 2FA non si entra.
export default async function Layout({ children }: { children: ReactNode }) {
  await richiediUtente();
  return children;
}
