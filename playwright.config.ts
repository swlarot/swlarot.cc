import { defineConfig } from "@playwright/test";

/** swlarot en :3300 (`bun run dev`); un worker (host de poca memoria). `channel: "chromium"`: el navegador completo; el
 *  headless-shell de esta versión de Playwright no está instalado y así no hace falta bajarlo. */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 60_000,
  workers: 1,
  use: { channel: "chromium", baseURL: "http://localhost:3300", viewport: { width: 1440, height: 900 } },
  webServer: { command: "bun run dev", url: "http://localhost:3300", reuseExistingServer: true, timeout: 120_000 },
});
