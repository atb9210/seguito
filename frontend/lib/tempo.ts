// Ora, soldi e testi dei contatti, in italiano. Fuso fisso: stessa ora su ogni dispositivo.
import type { Allegato, Messaggio } from "@/lib/contratto";

const timeZone = "Europe/Rome";
const giorno = (d: Date) => d.toLocaleDateString("it-IT", { timeZone });

export function oraBreve(iso: string): string {
  const d = new Date(iso);
  const oggi = giorno(d) === giorno(new Date());
  const ieri = giorno(new Date(Date.now() - 86400000));
  if (oggi) return d.toLocaleTimeString("it-IT", { timeZone, hour: "2-digit", minute: "2-digit" });
  if (giorno(d) === ieri) return "Ieri";
  return d.toLocaleDateString("it-IT", { timeZone, day: "2-digit", month: "2-digit" });
}

export function finestraChiusa(rispostaEntro: string | null): boolean {
  if (!rispostaEntro) return true;
  return new Date(rispostaEntro).getTime() <= Date.now();
}

export function euro(cent: number | null): string {
  if (cent === null) return "Non indicato";
  return (cent / 100).toLocaleString("it-IT", { style: "currency", currency: "EUR" });
}

export function nomeMostrato(c: { nome: string | null; telefono: string }): string {
  return c.nome ?? c.telefono;
}

export const ETICHETTA_ALLEGATO: Record<Allegato, string> = {
  foto: "Foto", audio: "Audio", video: "Video", documento: "Documento",
};

export const anteprima = (m: Messaggio | null) =>
  m ? [m.allegato && ETICHETTA_ALLEGATO[m.allegato], m.testo].filter(Boolean).join(" ") : "Nessun messaggio";
