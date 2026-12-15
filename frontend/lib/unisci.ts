import type { Messaggio } from "@/lib/contratto";

const chiave = (m: Messaggio) => m.data + m.id;

/** Aggiunge i nuovi e aggiorna gli stati, senza doppioni, dal più vecchio. */
export const unisci = (vecchi: Messaggio[], nuovi: Messaggio[]) =>
  [...new Map([...vecchi, ...nuovi].map((m) => [m.id, m])).values()]
    .sort((a, b) => (chiave(a) < chiave(b) ? -1 : 1));
