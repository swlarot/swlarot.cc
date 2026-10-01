import { test, expect, type Page } from "@playwright/test";
import { sinEntrada, pasadorListo } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

/** Espera a ver, mientras ocurre, una animación de recorte (clip-path) sobre el elemento que cumple `selector`. */
const vioRecorte = (page: Page, selector: string) => page.waitForFunction((sel) => document.getAnimations().some((a) => {
  const t = (a.effect as KeyframeEffect | null)?.target;
  return t instanceof Element && t.matches(sel) && (a.effect as KeyframeEffect).getKeyframes().some((k) => typeof k.clipPath === "string" && k.clipPath.startsWith("inset("));
}), selector, { polling: "raf", timeout: 45_000 });

test("abrir un proyecto: la página nueva crece desde su viñeta y el foco cae en su título", async ({ page }) => {
  // en desarrollo la primera visita a una ruta la compila (en la suite completa, > 45 s con poca RAM); en producción ya está hecha
  await page.request.get("/work/abogados");
  await page.goto("/work");
  await pasadorListo(page);
  const recorte = vioRecorte(page, "[data-pagina='/work/abogados']");
  await page.locator('a[data-vineta][href="/work/abogados"]').click();
  await recorte;
  await expect(page).toHaveURL(/\/work\/abogados$/);
  await expect(page.locator("h1")).toBeFocused();
});

test("al volver con «atrás», la hoja se encoge hasta su viñeta, desaparece y el foco queda en esa viñeta", async ({ page }) => {
  await page.goto("/work");
  await pasadorListo(page);
  await page.locator('a[data-vineta][href="/work/niiko"]').click();
  await expect(page).toHaveURL(/\/work\/niiko$/, { timeout: 45_000 });
  await pasadorListo(page);
  const cierre = page.waitForFunction(() => document.querySelector("[data-cierre]")?.getAnimations().length === 1, undefined, { polling: "raf", timeout: 45_000 });
  await page.goBack();
  await cierre;
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator("[data-cierre]")).toHaveCount(0, { timeout: 3000 });
  await expect(page.locator('a[data-vineta][href="/work/niiko"]')).toBeFocused();
});

test("con movimiento reducido no hay crecimiento: se navega con el fundido de siempre", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es/work");
  await pasadorListo(page);
  await page.locator('a[data-vineta][href="/es/work/mvoom"]').click();
  await expect(page).toHaveURL(/\/es\/work\/mvoom$/, { timeout: 45_000 });
  await pasadorListo(page);
  expect(await page.evaluate(() => document.getAnimations().filter((a) => (a.effect as KeyframeEffect).getKeyframes().some((k) => typeof k.clipPath === "string" && k.clipPath.startsWith("inset(") && k.clipPath !== "inset(0px 0px 0px 0px)")).length)).toBe(0);
});
