import { test, expect } from "@playwright/test";
import { sinEntrada, pasadorListo, RAIZ } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("la rueda pasa de la portada a Work; el foco cae en el H1 nuevo y todo queda a la vista", async ({ page }) => {
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0); // primera carga: sin animación
  await pasadorListo(page);
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 120);
  // en desarrollo Next compila /work la primera vez que se visita (en producción ya está hecha y precargada); con poca RAM, > 20 s
  await expect(page).toHaveURL(/\/work$/, { timeout: 45_000 });
  await expect(page.locator("h1")).toBeFocused();
  await page.waitForTimeout(1000);
  const ops = await page.locator("[data-vineta]:visible").evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
  expect(ops.every((o) => o === "1")).toBe(true);
});

test("una ráfaga de rueda sin pausa que cruza el cambio de página pasa UNA sola vez", async ({ page }) => {
  await page.goto("/work");
  await pasadorListo(page);
  await page.mouse.move(720, 450);
  for (let i = 0; i < 50; i++) { await page.mouse.wheel(0, i < 25 ? -50 : 50); await page.waitForTimeout(20); }
  await page.waitForTimeout(600);
  await expect(page).toHaveURL(RAIZ);
});

test("teclas: → pasa, ← vuelve; con un modificador no hace nada", async ({ page }) => {
  await page.goto("/");
  await pasadorListo(page);
  await page.keyboard.press("Meta+ArrowRight");
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(RAIZ);
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/\/work$/);
  await page.waitForTimeout(900);
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(RAIZ);
});

test("en modo tira (390 px) la rueda hace scroll normal y no pasa página", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.mouse.move(195, 400);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(600);
  await expect(page).toHaveURL(RAIZ);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
});

test.describe("movimiento reducido", () => {
  test.use({ reducedMotion: "reduce" });
  test("el pase es un fundido corto y no se pierde nada", async ({ page }) => {
    await page.goto("/");
    await pasadorListo(page);
    await page.keyboard.press("ArrowRight");
    await expect(page).toHaveURL(/\/work$/);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    await expect(page.locator("h1")).toBeVisible();
  });
});

test("en el teléfono, tocar «Next page» pasa la página con su coreografía y el foco llega al H1", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await pasadorListo(page);
  await page.locator(".vineta-siguiente").click();
  await expect(page).toHaveURL(/\/work$/, { timeout: 20_000 });
  await expect(page.locator("h1")).toBeFocused();
});

test.describe("tableta táctil en horizontal", () => {
  test.use({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true });
  test("lee en tira y tiene «Next page» para pasar", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".vineta-siguiente")).toBeVisible();
  });
});
