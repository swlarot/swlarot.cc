import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { REDES, CORREO } from "../../lib/redes";
import { sinEntrada, textoFueraDeViñeta, graves } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("Contacto: el correo, los cuatro perfiles con rel=me, el estudio para proyectos y el final del libro", async ({ page }) => {
  for (const [u, h1, portada] of [["/contact", "Contact", "/"], ["/es/contact", "Contacto", "/es"]] as const) {
    await page.goto(u);
    await expect(page.locator("h1")).toHaveText(h1);
    await expect(page.locator(`a[href="mailto:${CORREO}"]`)).toHaveCount(1);
    for (const r of REDES) await expect(page.locator(`a[rel~="me"][href="${r.href}"]`), r.id).toHaveCount(1);
    await expect(page.locator('a[href="https://vorluno.dev/new-project"]')).toHaveCount(1);
    await expect(page.locator(`a[data-fin][href="${portada}"]`)).toHaveCount(1);
  }
});

test("copiar el correo lo deja en el portapapeles y lo dice", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Copy the email" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(CORREO);
  await expect(page.locator("[data-copiado]")).toHaveText("Copied");
});

test("Contacto: el texto cabe en sus viñetas (1280×720, 1440×900) y en la tira a 400 px", async ({ page }) => {
  for (const [w, h] of [[1280, 720], [1440, 900], [400, 860]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const u of ["/contact", "/es/contact"]) {
      await page.goto(u);
      await page.evaluate(() => document.fonts.ready);
      expect(await textoFueraDeViñeta(page), `${u} a ${w}×${h}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(w);
    }
  }
});

test("axe limpio en Contacto (en y es)", async ({ page }) => {
  for (const u of ["/contact", "/es/contact"]) {
    await page.goto(u);
    expect(graves((await new AxeBuilder({ page }).analyze()).violations), u).toEqual([]);
  }
});

test("el foco del teclado se ve también dentro de la viñeta de tinta (contorno en papel, no tinta sobre tinta)", async ({ page }) => {
  await page.goto("/contact");
  const correo = page.locator("a.contacto-correo");
  await correo.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  const r = await correo.evaluate((e) => ({ contorno: getComputedStyle(e).outlineColor, fondo: getComputedStyle(e.closest("[data-vineta]")!).backgroundColor }));
  expect(r.contorno).not.toBe(r.fondo);
});
