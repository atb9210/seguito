import type { Contatto } from "@/lib/contratto";

const senzaSpazi = (testo: string) => testo.toLowerCase().replace(/\s/g, "");

/** Cerca per nome o telefono, anche scritto senza spazi. Fase vuota = tutte. */
export const filtra = (contatti: Contatto[], cerca: string, fase: string) =>
  contatti.filter((c) =>
    (!fase || c.fase === fase) && senzaSpazi((c.nome ?? "") + c.telefono).includes(senzaSpazi(cerca)));
