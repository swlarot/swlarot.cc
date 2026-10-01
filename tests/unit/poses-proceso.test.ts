import { test, expect } from "bun:test";
import { alfaDeGris, silueta, componer, lineaDominante } from "../../lib/poses-proceso";

test("alfaDeGris: tinta opaca, crema transparente, medios proporcionales", () => {
  expect(alfaDeGris(0)).toBe(255);
  expect(alfaDeGris(30)).toBe(255);
  expect(alfaDeGris(245)).toBe(0);
  expect(alfaDeGris(255)).toBe(0);
  const medio = alfaDeGris(Math.round((0.18 * 255 + 0.93 * 255) / 2));
  expect(medio).toBeGreaterThan(120);
  expect(medio).toBeLessThan(135);
});

/** Una «U» de tinta ABIERTA POR ABAJO que toca el borde inferior: la camiseta cortada de «corazón» o «pulgar». */
function uAbiertaAbajo(w = 40, h = 40): Uint8Array {
  const a = new Uint8Array(w * h);
  for (let y = 10; y < h; y++) { a[y * w + 10] = 255; a[y * w + 29] = 255; }
  for (let x = 10; x < 30; x++) a[10 * w + x] = 255;
  return a;
}

test("silueta: una figura cortada abajo queda cerrada por el borde de la imagen (el fallo del 29/09)", () => {
  const w = 40, h = 40;
  const s = silueta(uAbiertaAbajo(w, h), w, h, 64, 0);
  expect(s[30 * w + 20]).toBe(1); // dentro de la U
  expect(s[30 * w + 5]).toBe(0);  // fuera, a la izquierda
  expect(s[5 * w + 20]).toBe(0);  // fuera, encima
});

test("silueta: el cierre morfológico tapa un hueco de 2 px en el trazo", () => {
  const w = 40, h = 40;
  const a = uAbiertaAbajo(w, h);
  a[20 * w + 10] = 0; a[21 * w + 10] = 0; // un corte en la pared izquierda
  expect(silueta(a, w, h, 64, 0)[30 * w + 20]).toBe(0); // sin cierre, el relleno entra
  expect(silueta(a, w, h, 64, 2)[30 * w + 20]).toBe(1); // con cierre, no
});

test("componer: dentro de la silueta, papel opaco; fuera, tinta con su alfa", () => {
  const o = componer(new Uint8Array([255, 255, 0]), new Uint8Array([1, 0, 0]));
  expect([...o.slice(0, 4)]).toEqual([245, 241, 233, 255]);
  expect(o[7]).toBe(0);
  expect([...o.slice(8, 12)]).toEqual([21, 19, 15, 255]);
});

test("lineaDominante: la fila de la barra y la columna del borde", () => {
  const w = 50, h = 40, a = new Uint8Array(w * h);
  for (let x = 0; x < w; x++) a[5 * w + x] = 255;    // barra horizontal en y=5
  for (let y = 10; y < 38; y++) a[y * w + 47] = 255; // línea vertical en x=47
  const l = lineaDominante(a, w, h);
  expect(l.fila).toBeCloseTo(5 / 39, 3);
  expect(l.columna).toBeCloseTo(47 / 49, 3);
});
