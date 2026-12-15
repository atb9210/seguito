import { afterEach, beforeEach, expect, test, vi } from "vitest";

const CHIAVE = "chiave-di-prova-chiave-di-prova-00";
const avvia = (demo: "0" | "1") => {
  vi.resetModules();
  vi.stubEnv("DEMO", demo);
  vi.stubEnv("CRON_SECRET", CHIAVE);
};
const posta = async (percorso: string) => {
  const { POST } = await import("@/app/api/auth/[...all]/route");
  return (await POST(new Request(`http://localhost:3100/api/auth${percorso}`, {
    method: "POST", body: "{}", headers: { "content-type": "application/json", origin: "http://localhost:3100" },
  }))).status;
};
const ripristina = async (chiave: string) => {
  const { GET } = await import("@/app/api/ripristina/route");
  return (await GET(new Request("http://localhost:3100/api/ripristina", { headers: { authorization: `Bearer ${chiave}` } }))).status;
};
beforeEach(() => avvia("1"));
afterEach(() => vi.unstubAllEnvs());

test("nella demo non si toccano password, 2FA e sessioni", async () => {
  for (const p of ["/change-password", "/two-factor/enable", "/revoke-sessions", "/update-user", "//change-password"])
    expect(await posta(p)).toBe(404);
  expect(await posta("/sign-in/email")).not.toBe(404);
});

test("fuori dalla demo quelle rotte esistono", async () => {
  avvia("0");
  expect(await posta("/change-password")).not.toBe(404);
});

test("il ripristino vuole la chiave e la demo", async () => {
  expect(await ripristina("sbagliata")).toBe(404);
  expect(await ripristina(CHIAVE)).toBe(200);
  expect(await ripristina(CHIAVE)).toBe(200); // si può ripetere
  avvia("0");
  expect(await ripristina(CHIAVE)).toBe(404);
});
