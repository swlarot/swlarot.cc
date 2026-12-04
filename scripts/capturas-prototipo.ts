/*
  CAPTURAS DEL PROTOTIPO para la revisión de Jose (spec §10, fase 2): portada, Work y 404 en inglés y español a 1440, 1280
  y 400 px; la entrada a 1440 y 400; y el pase de página en vídeo, en tiempo real. `--disable-gpu-compositing`: sin él, el
  screencast de Playwright no captura las capas de GPU y el vídeo sale en blanco (lección del 22/09).
  Con `bun run dev` en marcha, desde la raíz del repo: node --experimental-strip-types --no-warnings scripts/capturas-prototipo.ts
*/
import { chromium } from "@playwright/test";
import { mkdirSync, renameSync } from "node:fs";

const BASE = "http://localhost:3300";
const SALIDA = "C:/vorluno/dev/swlarot/planning/evidencia/prototipo";
const ANCHOS = [[1440, 900], [1280, 800], [400, 860]] as const;
const RUTAS = [["portada", "/"], ["portada-es", "/es"], ["work", "/work"], ["work-es", "/es/work"], ["404", "/no-existe"]] as const;
const sinEntrada = () => { try { localStorage.setItem("swlarot.sonido", "off"); } catch { /* bloqueado */ } };

mkdirSync(SALIDA, { recursive: true });
const b = await chromium.launch({ channel: "chromium", args: ["--disable-gpu-compositing"] });

for (const [w, h] of ANCHOS) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  await ctx.addInitScript(sinEntrada);
  const p = await ctx.newPage();
  for (const [nombre, ruta] of RUTAS) {
    await p.goto(BASE + ruta, { waitUntil: "networkidle" });
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${SALIDA}/${nombre}-${w}.png`, fullPage: w < 900 });
  }
  await ctx.close();
  if (w === 1280) continue;
  const ctx2 = await b.newContext({ viewport: { width: w, height: h } });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE + "/", { waitUntil: "networkidle" });
  await p2.waitForTimeout(400);
  await p2.screenshot({ path: `${SALIDA}/entrada-${w}.png` });
  await ctx2.close();
}

const vctx = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: SALIDA, size: { width: 1440, height: 900 } } });
await vctx.addInitScript(sinEntrada);
const v = await vctx.newPage();
await v.goto(BASE + "/", { waitUntil: "networkidle" });
await v.locator('[data-pagina][data-pasador="listo"]').waitFor();
await v.waitForTimeout(1200);
await v.keyboard.press("ArrowRight");
await v.waitForTimeout(1600);
await v.keyboard.press("ArrowLeft");
await v.waitForTimeout(1600);
const video = v.video();
await vctx.close();
const ruta = await video?.path();
if (ruta) renameSync(ruta, `${SALIDA}/pase-de-pagina.webm`);
await b.close();
console.log(`capturas y vídeo en ${SALIDA}`);
