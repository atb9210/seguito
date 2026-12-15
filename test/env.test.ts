import { afterEach, expect, test, vi } from "vitest";

const carica = (url: string, token?: string) => {
  vi.resetModules();
  vi.stubEnv("DATABASE_URL", url);
  vi.stubEnv("DATABASE_AUTH_TOKEN", token);
  return import("@/lib/env");
};
afterEach(() => vi.unstubAllEnvs());

test("il database remoto vuole il token, quello locale no", async () => {
  await expect(carica("libsql://prova.turso.io")).rejects.toThrow("DATABASE_AUTH_TOKEN");
  await expect(carica("http://prova.turso.io", "t")).rejects.toThrow();
  await expect(carica("libsql://prova.turso.io", "t")).resolves.toBeDefined();
  await expect(carica("file:/tmp/prova.db")).resolves.toBeDefined();
});
