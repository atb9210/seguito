import { beforeEach, expect, test, vi } from "vitest";
import {
  aggiornaContatto, aggiungiNota, cambiaFase, elencoContatti, eliminaContatto, leggiImpostazioni, salvaImpostazioni,
} from "@/lib/contratto";
import { db } from "@/lib/db";
import { utente } from "@/lib/sessione";
import { messaggio } from "@/modules/messaggi/schema";
import { contatto } from "./schema";

vi.mock("@/lib/sessione", () => ({ utente: vi.fn() }));
const a = { contattoId: "a" };

beforeEach(async () => {
  vi.mocked(utente).mockResolvedValue({ id: "u" } as never);
  await db.delete(contatto);
  await db.insert(contatto).values([{ id: "a", telefono: "+39 1", nome: "Anna" }, { id: "b", telefono: "+39 2" }]);
});

test("senza utente nessuna modifica", async () => {
  vi.mocked(utente).mockResolvedValue(null);
  const esiti = [
    await cambiaFase({ ...a, fase: "vinto" }), await aggiornaContatto({ ...a, nome: "X", valoreCent: 1 }),
    await eliminaContatto(a), await leggiImpostazioni(), await salvaImpostazioni({ istruzioniAi: "x" }),
  ];
  expect(esiti).toEqual(Array(5).fill({ ok: false, errore: "non_autorizzato" }));
  expect(await db.select().from(contatto)).toHaveLength(2);
});

test("fase, nome e valore cambiano solo sul contatto scelto", async () => {
  expect(await cambiaFase({ ...a, fase: "vinto" })).toMatchObject({ dati: { fase: "vinto", nome: "Anna" } });
  expect(await aggiornaContatto({ ...a, nome: " ", valoreCent: 44900 })).toMatchObject({ dati: { nome: null, valoreCent: 44900 } });
  const r = await elencoContatti({ fase: "nuovo" });
  expect(r.ok && r.dati.map((c) => c.id)).toEqual(["b"]);
});

test("valori non ammessi e contatto inesistente", async () => {
  expect(await cambiaFase({ ...a, fase: "x" as never })).toMatchObject({ errore: "dati_non_validi" });
  expect(await aggiornaContatto({ ...a, nome: null, valoreCent: 1.5 })).toMatchObject({ errore: "dati_non_validi" });
  expect(await cambiaFase({ contattoId: "z", fase: "vinto" })).toMatchObject({ errore: "non_trovato" });
  expect(await eliminaContatto({ contattoId: "z" })).toMatchObject({ errore: "non_trovato" });
});

test("eliminare toglie il contatto e i suoi messaggi", async () => {
  await aggiungiNota({ ...a, testo: "x" });
  expect(await eliminaContatto(a)).toEqual({ ok: true, dati: null });
  expect(await db.select().from(messaggio)).toEqual([]);
  expect((await db.select().from(contatto)).map((c) => c.id)).toEqual(["b"]);
});

test("le istruzioni per l'AI si salvano e si rileggono", async () => {
  await salvaImpostazioni({ istruzioniAi: "uno" });
  await salvaImpostazioni({ istruzioniAi: "due" });
  expect(await leggiImpostazioni()).toEqual({ ok: true, dati: { istruzioniAi: "due", notificheAttive: false } });
});
