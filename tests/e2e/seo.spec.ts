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

test("el sitemap declara x-default y la 404 no se indexa ni hereda la canónica", async ({ page, request }) => {
  expect(await (await request.get("/sitemap.xml")).text()).toContain('hreflang="x-default"');
  await page.goto("/no-existe");
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("www también redirige robots.txt y sitemap.xml", async ({ request }) => {
  for (const ruta of ["/robots.txt", "/sitemap.xml"]) {
    const r = await request.get(ruta, { headers: { host: "www.swlarot.cc" }, maxRedirects: 0 });
    expect(r.status(), ruta).toBe(308);
  }
});

test("la marca SW: icono SVG, apple-icon y favicon.ico servidos y enlazados; en la nav, la marca en trazados con su nombre", async ({ page, request }) => {
  for (const [ruta, tipo] of [["/icon.svg", "image/svg+xml"], ["/apple-icon.png", "image/png"], ["/favicon.ico", "image/"]] as const) {
    const r = await request.get(ruta);
    expect(r.status(), ruta).toBe(200);
    expect(r.headers()["content-type"], ruta).toContain(tipo);
  }
  await page.goto("/");
  await expect(page.locator('link[rel="icon"][href*="/icon.svg"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
  const marca = page.locator(".nav-marca");
  await expect(marca).toHaveAttribute("aria-label", "swlarot, cover");
  await expect(marca.locator("svg path")).toHaveCount(2);
  // la marca se dibuja derecha y dentro de su caja (los contornos de fuente vienen con el eje Y invertido)
  const caja = await marca.locator("svg").boundingBox(), g = await marca.locator("svg g").boundingBox();
  expect(Math.abs(g!.y - caja!.y)).toBeLessThan(2);
  expect(Math.abs(g!.height - caja!.height)).toBeLessThan(2);
});

test("cada página y cada proyecto declaran su imagen OG absoluta (1200×630) y la tarjeta grande de X", async ({ page, request }) => {
  const rutas = ["/", "/work", "/work/niiko", "/lab", "/writing", "/about", "/contact", "/es", "/es/work/abogados", "/es/contact"];
  for (const u of rutas) {
    await page.goto(u);
    const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(og, u).toMatch(/^https:\/\/swlarot\.cc\/og\/[\w-]+-(en|es)\.png$/);
    const r = await request.get(new URL(og!).pathname);
    expect(r.status(), og!).toBe(200);
    await expect(page.locator('meta[property="og:image:width"]').first(), u).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[name="twitter:card"]'), u).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[property="og:url"]'), u).toHaveAttribute("content", new RegExp(`^https://swlarot\.cc${u === "/" ? "/?$" : u.replace(/\//g, "\/")}$`));
  }
});

test("llms.txt: quién soy, las páginas en los dos idiomas, los proyectos y el CV", async ({ request }) => {
  const r = await request.get("/llms.txt");
  expect(r.status()).toBe(200);
  expect(r.headers()["content-type"]).toContain("text/plain");
  const t = await r.text();
  for (const s of ["# José González (swlarot)", "https://swlarot.cc/about", "https://swlarot.cc/es/about", "https://swlarot.cc/work/niiko", "https://swlarot.cc/cv.pdf", "work@swlarot.cc", "## Hackathons"]) expect(t).toContain(s);
});

test("la plantilla de las imágenes OG no existe en producción ni se indexa", async ({ page }) => {
  await page.goto("/og-plantilla/portada");
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
});
