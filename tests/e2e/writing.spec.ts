import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { INSIGHTS } from "@vorluno/contenido/insights";
import { NOTAS_LINKEDIN, TEARDOWNS } from "../../lib/escritos";
import { sinEntrada, textoFueraDeViñeta, graves } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("Writing: los insights de Vorluno, las notas de LinkedIn en español y los teardowns de developers", async ({ page }) => {
  for (const [u, h1] of [["/writing", "Writing"], ["/es/writing", "Escritos"]] as const) {
    await page.goto(u);
    await expect(page.locator("h1")).toHaveText(h1);
    for (const i of INSIGHTS) await expect(page.locator(`a[href="https://vorluno.dev/insights/${i.slug}"]`)).toHaveCount(1);
    for (const n of NOTAS_LINKEDIN) await expect(page.locator(`a[href="${n.href}"]`)).toHaveCount(1);
    await expect(page.locator("a[href='https://developers.vorluno.dev/threads']")).toHaveCount(1);
    await expect(page.locator("main")).toContainText(String(TEARDOWNS));
  }
  // en la página en inglés, las notas (en español) lo declaran; en la española, los insights (en inglés)
  await page.goto("/writing");
  await expect(page.locator('[data-notas] [lang="es"]')).toHaveCount(NOTAS_LINKEDIN.length);
  await page.goto("/es/writing");
  await expect(page.locator('[data-insights] [lang="en"]')).toHaveCount(INSIGHTS.length);
});

test("Writing: el texto cabe en sus viñetas (1280×720, 1440×900) y en la tira a 400 px", async ({ page }) => {
  for (const [w, h] of [[1280, 720], [1440, 900], [400, 860]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const u of ["/writing", "/es/writing"]) {
      await page.goto(u);
      await page.evaluate(() => document.fonts.ready);
      expect(await textoFueraDeViñeta(page), `${u} a ${w}×${h}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(w);
    }
  }
});

test("axe limpio en Writing (en y es)", async ({ page }) => {
  for (const u of ["/writing", "/es/writing"]) {
    await page.goto(u);
    expect(graves((await new AxeBuilder({ page }).analyze()).violations), u).toEqual([]);
  }
});
