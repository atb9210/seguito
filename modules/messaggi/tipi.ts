export const TIPI = ["ricevuto", "inviato", "nota"] as const;
export const ALLEGATI = ["foto", "audio", "video", "documento"] as const;
export const STATI = ["in_invio", "inviato", "consegnato", "letto", "errore"] as const;

export type Allegato = (typeof ALLEGATI)[number];
export type Stato = (typeof STATI)[number];

export type Messaggio = {
  id: string;
  tipo: (typeof TIPI)[number];
  testo: string;
  allegato: Allegato | null;
  stato: Stato | null;
  data: string;
};
