import { test, expect } from "@playwright/test";
import { sinEntrada, pasadorListo } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

/** Cuenta escrituras al DOM durante 1,5 s con la página quieta. */
const escrituras = (page: import("@playwright/test").Page) => page.evaluate(() => new Promise<number>((ok) => {
  let n = 0;
  const mo = new MutationObserver((r) => { n += r.length; });
  mo.observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  setTimeout(() => { mo.disconnect(); ok(n); }, 1500);
}));

test("en reposo nada se escribe en el DOM ni se anima: la portada, y Work tras un pase", async ({ page }) => {
  await page.goto("/");
  await pasadorListo(page);
  await page.waitForTimeout(500);
  expect(await escrituras(page)).toBe(0);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/\/work$/, { timeout: 20_000 });
  await page.waitForTimeout(1200);
  expect(await escrituras(page)).toBe(0);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
