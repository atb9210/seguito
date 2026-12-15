import { expect, test, vi } from "vitest";
import type { Contatto, Messaggio } from "@/lib/contratto";
import { filtra } from "./filtra";
import { anteprima, finestraChiusa, oraBreve } from "./tempo";
import { unisci } from "./unisci";

const m = (id: string, data: string, altro: Partial<Messaggio> = {}): Messaggio =>
  ({ id, data, tipo: "inviato", testo: id, allegato: null, stato: "inviato", ...altro });

test("unisci ordina, toglie i doppioni e aggiorna lo stato", () => {
  const r = unisci([m("b", "2026-01-02"), m("a", "2026-01-01")], [m("b", "2026-01-02", { stato: "letto" }), m("c", "2026-01-02")]);
  expect(r.map((x) => `${x.id}:${x.stato}`)).toEqual(["a:inviato", "b:letto", "c:inviato"]);
});

test("finestra chiusa senza data o a tempo scaduto", () => {
  expect([null, new Date(Date.now() - 1000).toISOString(), new Date(Date.now() + 1000).toISOString()].map(finestraChiusa)).toEqual([true, true, false]);
});

test("anteprima mostra il tipo di allegato e il testo", () => {
  expect(anteprima(m("x", "", { allegato: "audio", testo: "" }))).toBe("Audio");
  expect(anteprima(m("x", "", { allegato: "foto", testo: "ecco" }))).toBe("Foto ecco");
});

test("oraBreve: oggi l'ora, poi Ieri, poi la data, sempre con l'ora italiana", () => {
  vi.useFakeTimers({ now: new Date("2026-12-15T23:30:00Z") }); // in Italia è già il 16
  expect(["2026-12-15T23:10:00Z", "2026-12-15T22:30:00Z", "2026-12-14T10:00:00Z"].map(oraBreve)).toEqual(["00:10", "Ieri", "14/12"]);
  vi.useRealTimers();
});

test("filtra per fase, nome e telefono senza spazi", () => {
  const c = [{ id: "a", nome: "Anna", telefono: "+39 000 1", fase: "nuovo" }, { id: "b", nome: null, telefono: "+39 000 2", fase: "vinto" }] as Contatto[];
  const id = (cerca: string, fase = "") => filtra(c, cerca, fase).map((x) => x.id);
  expect([id(""), id("ANNA"), id("390002"), id("", "vinto"), id("anna", "vinto")]).toEqual([["a", "b"], ["a"], ["b"], ["b"], []]);
});
