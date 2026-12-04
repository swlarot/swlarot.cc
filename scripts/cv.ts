/*
  VISTA PREVIA DEL CV IMPRIMIBLE (spec §10, plan 2 Task 7): imprime /cv y /es/cv (la ruta imprimible, que lee
  lib/trayectoria.ts como About) con Chromium a A4.
  Desde el 13/10/2026 public/cv.pdf y public/es/cv.pdf son el CV de Jose (JLGM-2026-CV-EN.pdf y JLGM-2026-CV-ES.pdf,
  exportados de su .docx): este guion ya NO escribe en public/ — deja la vista previa en tmp/cv/ (ignorada por git) para
  comparar. Para actualizar el CV del sitio se copian sus dos PDF nuevos encima de los de public/.
  Correr desde la raíz del repo con el sitio sirviéndose (bun run dev o next start):
    SWLAROT_PUERTO=3300 node --experimental-strip-types --no-warnings scripts/cv.ts
*/
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { validarPdf } from "./cv-pdf.ts";

const RAIZ = `http://localhost:${process.env.SWLAROT_PUERTO ?? "3300"}`;
const SALIDAS = [["/cv", "tmp/cv/cv-en.pdf"], ["/es/cv", "tmp/cv/cv-es.pdf"]] as const;

const navegador = await chromium.launch({ channel: "chromium" });
try {
  const pagina = await navegador.newPage();
  for (const [ruta, archivo] of SALIDAS) {
    const r = await pagina.goto(RAIZ + ruta, { waitUntil: "networkidle" });
    if (r?.status() !== 200) throw new Error(`${ruta}: respondió ${r?.status()}`);
    await pagina.evaluate(() => document.fonts.ready);
    const bytes = await pagina.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
    validarPdf(bytes, archivo, 5); // vista previa: el tope es el del CV de Jose (5 páginas), no el de 2 del PDF generado
    await mkdir(archivo.replace(/\/[^/]+$/, ""), { recursive: true });
    await writeFile(archivo, bytes);
    console.log(`${archivo}: ${(bytes.length / 1024).toFixed(0)} KB`);
  }
} finally {
  await navegador.close();
}
