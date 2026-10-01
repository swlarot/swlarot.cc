import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { sinEntrada, RAIZ } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("1440×900: cuatro viñetas que caben en la pantalla, una sola en tinta, el H1", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("José González");
  await expect(page.locator("[data-vineta]:visible")).toHaveCount(4);
  await expect(page.locator('[data-vineta][data-tipo="tinta"]:visible')).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(901);
});

test("el personaje sale recortado por el borde de su viñeta", async ({ page }) => {
  await page.goto("/");
  const r = await page.locator('[data-pose="pulgar"]').evaluate((img) => {
    const v = img.closest("[data-vineta]")!;
    const a = img.getBoundingClientRect(), b = v.getBoundingClientRect();
    return { sale: a.bottom > b.bottom, recorta: getComputedStyle(v).overflow === "hidden", cargada: (img as HTMLImageElement).naturalWidth > 0 };
  });
  expect(r).toEqual({ sale: true, recorta: true, cargada: true });
});

test("las puertas llevan a sus páginas en el idioma de la página", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator('a[data-vineta][href="/es/work"]:visible')).toHaveCount(1);
  await expect(page.locator('a[data-vineta][href="/es/lab"]:visible')).toHaveCount(1);
});

test("390 px: tira de una columna, en orden, sin desbordar", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const lefts = await page.locator("[data-vineta]:visible").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left)));
  expect(new Set(lefts).size).toBe(1);
});

test("sin JavaScript todo está a la vista", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(RAIZ);
  const ops = await page.locator("[data-vineta]").evaluateAll((els) => els.filter((e) => getComputedStyle(e).display !== "none").map((e) => getComputedStyle(e).opacity));
  expect(ops.length).toBeGreaterThanOrEqual(4);
  expect(ops.every((o) => o === "1")).toBe(true);
  await ctx.close();
});

test("la 404 del libro: el personaje asomándose por el borde de la viñeta", async ({ page }) => {
  expect((await page.goto("/no-existe"))?.status()).toBe(404);
  await expect(page.locator('[data-pose="asoma"]')).toBeVisible();
});

test("axe limpio en la portada, en los dos idiomas", async ({ page }) => {
  for (const u of ["/", "/es"]) {
    await page.goto(u);
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
  }
});

test("en la tira, la portada lleva como mucho tres poses (la de «Next page» va sin personaje)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("[data-pose]:visible")).toHaveCount(3);
});

test("el texto de la viñeta Lab no usa opacidad (color medido)", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator(".lab-linea").evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
});
