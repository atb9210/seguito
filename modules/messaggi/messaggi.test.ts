import { beforeEach, expect, test, vi } from "vitest";
import { db } from "@/lib/db";
import { aggiungiNota, elencoContatti, inviaMessaggio, leggiChat, segnaLetta } from "@/lib/contratto";
import { utente } from "@/lib/sessione";
import { contatto } from "@/modules/contatti/schema";
import { messaggio } from "./schema";

vi.mock("@/lib/sessione", () => ({ utente: vi.fn() }));

const ORA = 60 * 60 * 1000;
const fa = (ore: number) => new Date(Date.now() - ore * ORA);

beforeEach(async () => {
  vi.mocked(utente).mockResolvedValue({ id: "u" } as never);
  await db.delete(contatto);
  await db.insert(contatto).values([
    { id: "a", telefono: "+39 1", nome: "100% Anna", nonLetti: 2, ultimoRicevutoIl: fa(1), ultimoMessaggioIl: fa(1) },
    { id: "b", telefono: "+39 2", nome: "Bruno", ultimoRicevutoIl: fa(25), ultimoMessaggioIl: fa(25) },
  ]);
});

test("senza utente ogni funzione rifiuta", async () => {
  vi.mocked(utente).mockResolvedValue(null);
  const no = { ok: false, errore: "non_autorizzato" };
  const chi = { contattoId: "a" };
  expect(await elencoContatti({})).toEqual(no);
  expect(await leggiChat(chi)).toEqual(no);
  expect(await segnaLetta(chi)).toEqual(no);
  expect(await inviaMessaggio({ ...chi, testo: "x" })).toEqual(no);
  expect(await aggiungiNota({ ...chi, testo: "x" })).toEqual(no);
  expect(await db.select().from(messaggio)).toEqual([]);
});

test("input non valido o contatto inesistente", async () => {
  expect(await inviaMessaggio({ contattoId: "a", testo: "  " })).toMatchObject({ errore: "dati_non_validi" });
  expect(await leggiChat({ contattoId: { $ne: 1 } } as never)).toMatchObject({ errore: "dati_non_validi" });
  expect(await aggiungiNota({ contattoId: "zz", testo: "x" })).toMatchObject({ errore: "non_trovato" });
});

test("oltre 24 ore si può solo annotare", async () => {
  expect(await inviaMessaggio({ contattoId: "b", testo: "x" })).toMatchObject({ errore: "finestra_chiusa" });
  expect(await aggiungiNota({ contattoId: "b", testo: "x" })).toMatchObject({ ok: true });
});

test("l'invio sale in elenco, la nota non cambia l'ultimo messaggio", async () => {
  await inviaMessaggio({ contattoId: "a", testo: "ciao" });
  await aggiungiNota({ contattoId: "a", testo: "privata" });
  const r = await elencoContatti({ cerca: "0% a" });
  expect(r.ok && r.dati.map((c) => c.ultimoMessaggio?.testo)).toEqual(["ciao"]);
});

test("pagine da 50 senza perdere messaggi nello stesso istante", async () => {
  const creatoIl = fa(2);
  await db.insert(messaggio).values(Array.from({ length: 120 }, (_, i) =>
    ({ id: `m${i}`, contattoId: "a", tipo: "ricevuto" as const, testo: `${i}`, creatoIl })));
  const visti = new Set<string>();
  let primaDi: string | undefined;
  for (let altri = true; altri; ) {
    const r = await leggiChat({ contattoId: "a", primaDi });
    if (!r.ok) throw new Error(r.errore);
    r.dati.messaggi.forEach((m) => visti.add(m.id));
    ({ altri } = r.dati);
    primaDi = r.dati.messaggi[0]?.id;
  }
  expect(visti.size).toBe(120);
});

test("eliminare un contatto elimina i suoi messaggi", async () => {
  await aggiungiNota({ contattoId: "a", testo: "x" });
  await db.delete(contatto);
  expect(await db.select().from(messaggio)).toEqual([]);
});
