import { test, expect } from "@playwright/test";
import { sinEntrada } from "./util";

test.beforeEach(async ({ context }) => sinEntrada(context));

const sinBarra = (u: string | null) => (u ?? "").replace(/\/$/, "");

test("la portada lleva ProfilePage/Person y los hreflang en, es y x-default", async ({ page }) => {
  await page.goto("/");
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
  expect(ld.mainEntity.alternateName).toContain("swlarot");
  expect(ld.mainEntity.sameAs).toContain("https://github.com/swlarot");
  const alternas = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((ls) => ls.map((l) => [l.getAttribute("hreflang"), l.getAttribute("href")]));
  const mapa = Object.fromEntries(alternas.map(([h, u]) => [h, sinBarra(u)]));
  expect(mapa).toEqual({ en: "https://swlarot.cc", es: "https://swlarot.cc/es", "x-default": "https://swlarot.cc" });
});

test("robots y sitemap con los dos idiomas", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: https://swlarot.cc/sitemap.xml");
  const sm = await (await request.get("/sitemap.xml")).text();
  expect(sm).toContain("<loc>https://swlarot.cc/</loc>");
  expect(sm).toContain("<loc>https://swlarot.cc/es</loc>");
  expect(sm).toContain('hreflang="es"');
});
