// Struttura delle pagine: navigazione a sinistra da 768 px, in basso sul telefono.
import type { ReactNode } from "react";
import BarraNavigazione from "./BarraNavigazione";

// senzaBarra: sul telefono, con una chat aperta, lo spazio serve per scrivere.
export const Guscio = ({ children, senzaBarra = false }: { children: ReactNode; senzaBarra?: boolean }) => (
  <div className="flex h-full flex-col-reverse md:flex-row">
    <BarraNavigazione nascosta={senzaBarra} />
    <main className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</main>
  </div>
);
