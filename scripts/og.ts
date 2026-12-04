/*
  LAS IMÁGENES PARA REDES (plan 2 Task 12): fotografía /og-plantilla/<id> (solo existe en desarrollo) a 1200×630 en los dos
  idiomas y las deja en public/og/<id>-<idioma>.png, que se commitean. Correr desde la raíz del repo con `bun run dev` sirviendo:
    SWLAROT_PUERTO=3300 node --experimental-strip-types --no-warnings scripts/og.ts
*/
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import { execFileSync } from "node:child_process";

// la lista sale de lib/og.ts; la lee bun (que resuelve los imports sin extensión) y la fotografía Node (bun no lanza Chromium aquí)
const IDS: string[] = JSON.parse(execFileSync("bun", ["-e", 'import { OG_PAGINAS } from "./lib/og"; console.log(JSON.stringify(OG_PAGINAS.map((p) => p.id)))'], { encoding: "utf8" }));

const RAIZ = `http://localhost:${process.env.SWLAROT_PUERTO ?? "3300"}`;
await mkdir("public/og", { recursive: true });
const navegador = await chromium.launch({ channel: "chromium" });
try {
  const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
  for (const id of IDS) for (const idioma of ["en", "es"] as const) {
    const r = await pagina.goto(`${RAIZ}${idioma === "es" ? "/es" : ""}/og-plantilla/${id}`, { waitUntil: "networkidle" });
    if (r?.status() !== 200) throw new Error(`${id} (${idioma}): respondió ${r?.status()}`);
    await pagina.evaluate(() => document.fonts.ready);
    // dibujo a línea en dos tintas: con paleta de 64 colores pesa ~4 veces menos y no se nota
    await sharp(await pagina.locator(".og").screenshot()).png({ palette: true, colors: 64, effort: 10 }).toFile(`public/og/${id}-${idioma}.png`);
  }
  console.log(`public/og: ${IDS.length * 2} imágenes`);
} finally {
  await navegador.close();
}
