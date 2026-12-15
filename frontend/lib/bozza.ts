// La bozza resta nella scheda del browser: sopravvive a cambio chat e sessione scaduta.
const chiave = (contattoId: string) => `bozza:${contattoId}`;

export const leggiBozza = (contattoId: string) => sessionStorage.getItem(chiave(contattoId)) ?? "";

export const salvaBozza = (contattoId: string, testo: string) =>
  testo ? sessionStorage.setItem(chiave(contattoId), testo) : sessionStorage.removeItem(chiave(contattoId));
