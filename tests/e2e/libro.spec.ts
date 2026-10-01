import { test, expect } from "@playwright/test";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { sinEntrada, pasadorListo } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("el libro entero con el teclado: cinco pases de la portada a Contacto, y uno más no hace nada", async ({ page }) => {
  await page.goto("/");
  const destinos = [/\/work$/, /\/lab$/, /\/writing$/, /\/about$/, /\/contact$/];
  for (const d of destinos) {
    await pasadorListo(page);
    await page.keyboard.press("ArrowRight");
    await expect(page).toHaveURL(d, { timeout: 45_000 });
    await expect(page.locator("h1")).toBeFocused();
  }
  await pasadorListo(page);
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(900);
  await expect(page).toHaveURL(/\/contact$/);
});

test("el sumario: las seis páginas con su número, la actual marcada, y anterior/siguiente", async ({ page }) => {
  await page.goto("/es/lab");
  const sumario = page.locator("details.sumario");
  await expect(sumario.locator("summary")).toContainText("p. 03 / 06");
  await sumario.locator("summary").click();
  await expect(sumario.locator("li")).toHaveCount(6);
  await expect(sumario.locator('a[aria-current="page"]')).toHaveAttribute("href", "/es/lab");
  await expect(page.locator('a[rel="prev"]')).toHaveAttribute("href", "/es/work");
  await expect(page.locator('a[rel="next"]')).toHaveAttribute("href", "/es/writing");
});

test("en un proyecto: la nav marca Work, → pasa al siguiente proyecto y ← vuelve a Work desde el primero", async ({ page }) => {
  const [primero, segundo] = PROYECTOS;
  await page.goto(`/work/${primero.slug}`);
  await expect(page.locator(".nav-enlaces a[aria-current]")).toHaveAttribute("href", "/work");
  await pasadorListo(page);
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(new RegExp(`/work/${segundo.slug}$`), { timeout: 45_000 });
  await pasadorListo(page);
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(new RegExp(`/work/${primero.slug}$`), { timeout: 45_000 });
  await pasadorListo(page);
  await page.keyboard.press("ArrowLeft");
  await expect(page).toHaveURL(/\/work$/, { timeout: 45_000 });
});

test("400 px: la nav con sus cinco secciones no desborda, en los dos idiomas", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 860 });
  for (const u of ["/about", "/es/about"]) {
    await page.goto(u);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(400);
    await expect(page.locator(".nav-enlaces li")).toHaveCount(5);
  }
});
