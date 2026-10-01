import { defineConfig } from "@playwright/test";

/** El puerto se puede cambiar (SWLAROT_PUERTO) para probar sin tocar un servidor que ya esté sirviendo en el 3300. */
const PUERTO = process.env.SWLAROT_PUERTO ?? "3300";
const BASE = `http://localhost:${PUERTO}`;

/** swlarot en :3300 (`bun run dev`); un worker (host de poca memoria). `channel: "chromium"`: el navegador completo; el
 *  headless-shell de esta versión de Playwright no está instalado y así no hace falta bajarlo. */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 60_000,
  workers: 1,
  use: { channel: "chromium", baseURL: BASE, viewport: { width: 1440, height: 900 } },
  webServer: { command: `bunx next dev -p ${PUERTO}`, url: BASE, reuseExistingServer: true, timeout: 120_000 },
});
