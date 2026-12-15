import { z } from "zod";
import { idContatto } from "@/modules/contatti/validazione";

export const leggi = idContatto.extend({ primaDi: z.string().min(1).max(64).optional() });

// 4096 caratteri è il limite di WhatsApp per un testo.
export const scrivi = idContatto.extend({ testo: z.string().trim().min(1).max(4096) });
