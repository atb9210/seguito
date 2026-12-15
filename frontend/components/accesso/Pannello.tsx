// Cornice delle schermate di accesso.
import type { ReactNode } from "react";

export const Pannello = ({ titolo, testo, children }: { titolo: string; testo: string; children: ReactNode }) => (
  <main className="flex min-h-full flex-col items-center bg-white px-6 py-12 sm:justify-center sm:bg-fondo">
    <div className="w-full max-w-sm sm:box-content sm:rounded-2xl sm:border sm:bg-white sm:p-8">
      <img src="/icon.png" alt="" className="size-14 rounded-xl" />
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{titolo}</h1>
      <p className="mt-1 text-sm text-tenue">{testo}</p>
      <div className="mt-6">{children}</div>
    </div>
  </main>
);
