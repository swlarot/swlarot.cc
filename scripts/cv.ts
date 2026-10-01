/*
  EL CV EN PDF (spec §10, plan 2 Task 7): imprime /cv y /es/cv (la ruta imprimible, que lee lib/trayectoria.ts como About)
  con Chromium a A4 y los deja en public/cv.pdf y public/es/cv.pdf, que se commitean (producción no imprime nada).
  Correr desde apps/swlarot con el sitio sirviéndose (bun run dev o next start):
    SWLAROT_PUERTO=3300 node --experimental-strip-types --no-warnings scripts/cv.ts
*/
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { validarPdf } from "./cv-pdf.ts";

const RAIZ = `http://localhost:${process.env.SWLAROT_PUERTO ?? "3300"}`;
const SALIDAS = [["/cv", "public/cv.pdf"], ["/es/cv", "public/es/cv.pdf"]] as const;

const navegador = await chromium.launch({ channel: "chromium" });
try {
  const pagina = await navegador.newPage();
  for (const [ruta, archivo] of SALIDAS) {
    const r = await pagina.goto(RAIZ + ruta, { waitUntil: "networkidle" });
    if (r?.status() !== 200) throw new Error(`${ruta}: respondió ${r?.status()}`);
    await pagina.evaluate(() => document.fonts.ready);
    const bytes = await pagina.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
    validarPdf(bytes, archivo);
    await mkdir(archivo.replace(/\/[^/]+$/, ""), { recursive: true });
    await writeFile(archivo, bytes);
    console.log(`${archivo}: ${(bytes.length / 1024).toFixed(0)} KB`);
  }
} finally {
  await navegador.close();
}
