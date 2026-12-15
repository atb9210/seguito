import type { Messaggio } from "@/modules/messaggi/tipi";

export const FASI = ["nuovo", "trattativa", "vinto", "perso"] as const;
export type Fase = (typeof FASI)[number];

export type Contatto = {
  id: string;
  nome: string | null;
  telefono: string;
  fase: Fase;
  valoreCent: number | null;
  nonLetti: number;
  ultimoMessaggio: Messaggio | null;
  rispostaEntro: string | null;
};
