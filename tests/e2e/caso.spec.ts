import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { sinEntrada, textoFueraDeViñeta, graves } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

test("las doce páginas de proyecto: su título, los cuatro bloques y el caso completo en vorluno.dev", async ({ page }) => {
  for (const p of PROYECTOS) {
    for (const [base, completo] of [["", "Full case on vorluno.dev"], ["/es", "El caso completo en vorluno.dev"]] as const) {
      const r = await page.goto(`${base}/work/${p.slug}`);
      expect(r?.status(), p.slug).toBe(200);
      await expect(page.locator("h1")).toHaveText(p.titulo);
      await expect(page.locator("h2")).toHaveCount(4);
      await expect(page.getByRole("link", { name: completo })).toHaveAttribute("href", `https://vorluno.dev/work/${p.slug}`);
    }
  }
});

test("un proyecto que no existe es la 404 del libro", async ({ page }) => {
  const r = await page.goto("/work/no-existe");
  expect(r?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This page isn't in the book.");
});

test("el texto cabe en sus viñetas a 1280×720 y 1440×900, en los dos idiomas", async ({ page }) => {
  for (const [w, h] of [[1280, 720], [1440, 900]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const p of PROYECTOS) for (const base of ["", "/es"]) {
      await page.goto(`${base}/work/${p.slug}`);
      await page.evaluate(() => document.fonts.ready);
      expect(await textoFueraDeViñeta(page), `${base}/work/${p.slug} a ${w}×${h}`).toEqual([]);
    }
  }
});

test("en reposo el vídeo no suena ni descarga; al pasar el cursor, suena en color; al irse, se pausa", async ({ page }) => {
  await page.goto("/work/mvoom");
  const video = page.locator("video");
  await page.waitForTimeout(600);
  expect(await video.evaluate((v: HTMLVideoElement) => ({ src: v.getAttribute("src"), pausado: v.paused }))).toEqual({ src: null, pausado: true });
  await video.locator("xpath=ancestor::*[@data-vineta]").hover();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0), { timeout: 20_000 }).toBe(true);
  await expect(page.getByRole("button", { name: "Pause: mvoom" })).toBeVisible();
  await page.mouse.move(5, 5);
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test("con movimiento reducido el vídeo no arranca solo, pero el botón lo pone en marcha", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es/work/niiko");
  const video = page.locator("video");
  await video.locator("xpath=ancestor::*[@data-vineta]").hover();
  await page.waitForTimeout(600);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.getByRole("button", { name: "Ver el sitio en marcha" }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused), { timeout: 20_000 }).toBe(true);
});

test("400 px: la tira no desborda y el texto se lee entero", async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 860 });
  for (const u of ["/work/niiko", "/es/work/gruposoluciones"]) {
    await page.goto(u);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), u).toBeLessThanOrEqual(400);
    expect(await textoFueraDeViñeta(page), u).toEqual([]);
  }
});

test("axe limpio en un proyecto en inglés y otro en español", async ({ page }) => {
  for (const u of ["/work/abogados", "/es/work/devcraft"]) {
    await page.goto(u);
    expect(graves((await new AxeBuilder({ page }).analyze()).violations), u).toEqual([]);
  }
});

test("Work abre cada proyecto aquí, en su página, no en vorluno.dev", async ({ page }) => {
  await page.goto("/es/work");
  for (const p of PROYECTOS) await expect(page.locator(`a[data-vineta][href="/es/work/${p.slug}"]`)).toHaveCount(1);
});
