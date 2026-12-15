// Carica dati-finti.json. Sostituisce solo i contatti finti, quelli con prefisso +39 000.
import { semina } from "@/lib/semina";

console.log(`Caricati ${await semina()} contatti finti.`);
