// Navigazione: Chat / Clienti / Impostazioni, con voce attiva. In basso sul telefono, a sinistra da 768 px.
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icona } from "./Icona";

const VOCI = [
  { href: "/chat", icona: "chat", testo: "Chat" },
  { href: "/clienti", icona: "clienti", testo: "Clienti" },
  { href: "/impostazioni", icona: "impostazioni", testo: "Impostazioni" },
] as const;

export default function BarraNavigazione({ nascosta }: { nascosta: boolean }) {
  const percorso = usePathname();
  return (
    <nav aria-label="Sezioni" className={`${nascosta ? "hidden" : "flex"} border-t bg-white px-2 pb-[env(safe-area-inset-bottom)]
      md:flex md:w-26 md:shrink-0 md:flex-col md:gap-1 md:border-0 md:bg-marca-scura md:py-3`}>
      {VOCI.map((v) => {
        const attiva = percorso === v.href;
        return (
          <Link key={v.href} href={v.href} aria-current={attiva ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-xs transition-colors
              md:flex-none md:py-3 md:focus-visible:outline-white ${attiva
              ? "font-semibold text-marca md:bg-white/15 md:text-white"
              : "text-tenue md:text-white/80 md:hover:bg-white/10"}`}>
            <Icona nome={v.icona} className="size-6" />{v.testo}
          </Link>
        );
      })}
    </nav>
  );
}
