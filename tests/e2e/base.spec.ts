import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/* swlarot.cc, fase 0: inglés en la raíz, español en /es, /en → 308, 404 del libro, 390 px sin desbordar. Contra :3300. */
const graves = async (page: import("@playwright/test").Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);

test("/: inglés en la raíz, el nombre y las salidas; axe limpio", async ({ page }) => {
  const r = await page.goto("/");
  expect(r?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveText("José González");
  await expect(page.locator('a[href="https://x.com/swlarot"]')).toBeVisible();
  await expect(page.locator('a[href="https://github.com/swlarot"]')).toBeVisible();
  expect(await graves(page)).toEqual([]);
});

test("/es: español, y el enlace de idioma vuelve a la raíz", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("main")).toContainText("Construyo todo");
  await page.getByRole("link", { name: "Read in English" }).click();
  await expect(page).toHaveURL("http://localhost:3300/");
});

test("/en y /en/… redirigen con 308 a la ruta sin prefijo", async ({ request }) => {
  const r = await request.get("/en/work", { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers()["location"]).toMatch(/\/work$/);
});

test("una ruta que no existe da 404 con la página del libro, en su idioma", async ({ page }) => {
  expect((await page.goto("/no-existe"))?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This page isn't in the book.");
  expect((await page.goto("/es/no-existe"))?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Esta página no está en el libro.");
});

test("a 390 px nada desborda", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
