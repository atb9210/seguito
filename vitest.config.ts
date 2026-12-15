import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": import.meta.dirname,
      "server-only": `${import.meta.dirname}/test/vuoto.ts`,
    },
  },
  test: {
    // Database temporaneo: i test non toccano mai quello vero.
    env: {
      DATABASE_URL: "file:/tmp/seguito-test.db",
      BETTER_AUTH_SECRET: "solo-per-i-test-solo-per-i-test-00",
      BETTER_AUTH_URL: "http://localhost:3100",
    },
    globalSetup: "./test/prepara.ts",
    fileParallelism: false,
  },
});
