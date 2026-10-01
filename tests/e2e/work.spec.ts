import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { sinEntrada } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));
const PROYECTO = 'a[data-vineta][href^="https://vorluno.dev/work/"]';

test("Work: el título y seis proyectos con su captura en dos tintas y su enlace al caso", async ({ page }) => {
  await page.goto("/work");
  await expect(page.locator("h1")).toHaveText("Work");
  await expect(page.locator(PROYECTO)).toHaveCount(6);
  expect(await page.locator(PROYECTO).first().locator(".captura-tinta").evaluate((i) => getComputedStyle(i).filter)).toContain("dos-tintas");
  // los pósters vienen de vorluno.dev por red: se espera a que carguen, no se miden al instante
  await expect.poll(() => page.locator(".captura-tinta").evaluateAll((is) => is.every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0)), { timeout: 20_000 }).toBe(true);
});

test("al pasar el cursor la captura recupera su color", async ({ page }) => {
  await page.goto("/work");
  const v = page.locator(PROYECTO).first();
  await v.hover();
  await expect.poll(() => v.locator(".captura-color").evaluate((i) => getComputedStyle(i).opacity)).toBe("1");
});

test("/es/work: en español, con las fechas en español", async ({ page }) => {
  await page.goto("/es/work");
  await expect(page.locator("h1")).toHaveText("Trabajo");
  await expect(page.locator("main")).toContainText("abr. 2026");
});

test("390 px: la portada termina con «Next page» hacia Work; Work no desborda", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const sig = page.locator(".vineta-siguiente");
  await expect(sig).toBeVisible();
  await expect(sig).toHaveAttribute("href", "/work");
  await page.goto("/work");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("en escritorio la viñeta «siguiente» no existe para nadie", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".vineta-siguiente")).toBeHidden();
});

test("axe limpio en Work (en y es) y el sitemap trae Work en los dos idiomas", async ({ page, request }) => {
  for (const u of ["/work", "/es/work"]) {
    await page.goto(u);
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
  }
  const sm = await (await request.get("/sitemap.xml")).text();
  expect(sm).toContain("<loc>https://swlarot.cc/work</loc>");
  expect(sm).toContain("<loc>https://swlarot.cc/es/work</loc>");
});

test("el título de Work cabe en su viñeta, en inglés y en español, a 1280 y 1440", async ({ page }) => {
  for (const [w, h] of [[1280, 800], [1440, 900]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const u of ["/work", "/es/work"]) {
      await page.goto(u);
      const r = await page.locator("h1").evaluate((e) => ({ s: e.scrollWidth, c: e.clientWidth }));
      expect(r.s, `${u} a ${w}`).toBeLessThanOrEqual(r.c);
    }
  }
});
