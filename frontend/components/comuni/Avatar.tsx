// Iniziali del cliente; se c'è solo il numero, una persona.
import { Icona } from "./Icona";

const iniziali = (nome: string) => {
  const parole = nome.trim().split(/\s+/);
  return (parole.length > 1 ? parole[0]!.charAt(0) + parole.at(-1)!.charAt(0) : nome.trim().slice(0, 2)).toUpperCase();
};

export const Avatar = ({ nome }: { nome: string | null }) => (
  <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-marca/15 text-sm font-semibold text-marca-scura">
    {nome?.trim() ? iniziali(nome) : <Icona nome="persona" />}
  </span>
);
