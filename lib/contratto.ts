// Indice per il frontend: le pagine usano solo quello che c'è qui.
// Passi successivi: suggerisciRisposta, attivaNotifiche, disattivaNotifiche.
export {
  aggiornaContatto, cambiaFase, elencoContatti, eliminaContatto, segnaLetta,
} from "@/modules/contatti/controller";
export { leggiImpostazioni, salvaImpostazioni } from "@/modules/impostazioni/controller";
export { aggiungiNota, inviaMessaggio, leggiChat } from "@/modules/messaggi/controller";

export type { Contatto, Fase } from "@/modules/contatti/tipi";
export type { Impostazioni } from "@/modules/impostazioni/tipi";
export type { Allegato, Messaggio, Stato } from "@/modules/messaggi/tipi";
export type { Errore, Risultato } from "./risultato";
