import { z } from "zod";

export const nessunInput = z.void();
export const salvataggio = z.object({ istruzioniAi: z.string().trim().max(4000) });
