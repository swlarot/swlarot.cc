import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PUBLICADOS, RETIRADOS } from "../../lib/lab";
import { sinEntrada, textoFueraDeViñeta, graves } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("Lab: seis piezas publicadas con su vídeo y cinco retiradas con su porqué", async ({ page }) => {
  await page.goto("/lab");
  await expect(page.locator("h1")).toHaveText("Lab");
  await expect(page.locator("video")).toHaveCount(PUBLICADOS.length);
  for (const p of PUBLICADOS) await expect(page.locator(`a[href="${p.href}"]`).first()).toBeVisible();
  for (const r of RETIRADOS) await expect(page.locator("[data-retirados]")).toContainText(r.nombre.en);
  await page.goto("/es/lab");
  for (const r of RETIRADOS) await expect(page.locator("[data-retirados]")).toContainText(r.porque.es);
});

test("en reposo ningún vídeo suena ni tiene fuente; al pasar el cursor, ese y solo ese", async ({ page }) => {
  await page.goto("/lab");
  await page.waitForTimeout(800);
  const estado = () => page.locator("video").evaluateAll((vs) => vs.map((v) => ({ src: v.getAttribute("src"), pausado: (v as HTMLVideoElement).paused })));
  expect(await estado()).toEqual(PUBLICADOS.map(() => ({ src: null, pausado: true })));
  const segunda = page.locator("[data-vineta]").filter({ has: page.locator("video") }).nth(1);
  await segunda.hover();
  await expect.poll(async () => (await estado()).map((e) => e.pausado), { timeout: 20_000 }).toEqual(PUBLICADOS.map((_, i) => i !== 1));
  const otra = page.locator("[data-vineta]").filter({ has: page.locator("video") }).nth(3);
  await otra.hover();
  await expect.poll(async () => (await estado()).map((e) => e.pausado), { timeout: 20_000 }).toEqual(PUBLICADOS.map((_, i) => i !== 3));
});

test("Lab: el texto cabe en sus viñetas (1280×720, 1440×900) y en la tira a 400 px", async ({ page }) => {
  for (const [w, h] of [[1280, 720], [1440, 900], [400, 860]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const u of ["/lab", "/es/lab"]) {
      await page.goto(u);
      await page.evaluate(() => document.fonts.ready);
      expect(await textoFueraDeViñeta(page), `${u} a ${w}×${h}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(w);
    }
  }
});

test("axe limpio en Lab (en y es)", async ({ page }) => {
  for (const u of ["/lab", "/es/lab"]) {
    await page.goto(u);
    expect(graves((await new AxeBuilder({ page }).analyze()).violations), u).toEqual([]);
  }
});
