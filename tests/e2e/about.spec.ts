import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { EMPLEOS, CERTIFICACIONES } from "../../lib/trayectoria";
import { sinEntrada, textoFueraDeViñeta, graves } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("About: el origen firmado, los cinco empleos, las certificaciones y el CV de su idioma", async ({ page, request }) => {
  for (const [u, cv, h1, frase] of [["/about", "/cv.pdf", "About", "I got tired of companies"], ["/es/about", "/es/cv.pdf", "Sobre mí", "Me cansé de las empresas"]] as const) {
    await page.goto(u);
    await expect(page.locator("h1")).toHaveText(h1);
    await expect(page.locator("main")).toContainText(frase);
    await expect(page.locator("main")).toContainText("José González");
    for (const e of EMPLEOS) await expect(page.locator("[data-empleo]", { hasText: e.donde })).toHaveCount(1);
    for (const c of CERTIFICACIONES) await expect(page.locator("main")).toContainText(c.nombre);
    const enlace = page.locator(`a[href="${cv}"]`);
    await expect(enlace).toHaveCount(1);
    const r = await request.get(cv);
    expect(r.status(), cv).toBe(200);
    expect(r.headers()["content-type"]).toContain("application/pdf");
  }
});

test("About: el texto cabe en sus viñetas (1280×720, 1440×900) y en la tira a 400 px", async ({ page }) => {
  for (const [w, h] of [[1280, 720], [1440, 900], [400, 860]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const u of ["/about", "/es/about"]) {
      await page.goto(u);
      await page.evaluate(() => document.fonts.ready);
      expect(await textoFueraDeViñeta(page), `${u} a ${w}×${h}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(w);
    }
  }
});

test("axe limpio en About (en y es)", async ({ page }) => {
  for (const u of ["/about", "/es/about"]) {
    await page.goto(u);
    expect(graves((await new AxeBuilder({ page }).analyze()).violations), u).toEqual([]);
  }
});
