import { z } from "zod";
import { FASI } from "./tipi";

export const idContatto = z.object({ contattoId: z.string().min(1).max(64) });

export const cambioFase = idContatto.extend({ fase: z.enum(FASI) });

export const modifica = idContatto.extend({
  nome: z.string().trim().max(100).nullable().transform((nome) => nome || null),
  valoreCent: z.number().int().min(0).max(100_000_000).nullable(),
});

export const filtroContatti = z.object({
  fase: z.enum(FASI).optional(),
  cerca: z.string().trim().max(100).optional(),
});
