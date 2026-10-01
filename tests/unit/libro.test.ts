import { test, expect } from "bun:test";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { PAGINAS, numeroDe, siguiente, anterior, capituloDe } from "../../lib/libro";

test("el libro: seis páginas en el orden de la spec §3", () => {
  expect(PAGINAS.map((p) => p.ruta)).toEqual(["/", "/work", "/lab", "/writing", "/about", "/contact"]);
  expect(PAGINAS.map((p) => numeroDe(p.ruta))).toEqual([1, 2, 3, 4, 5, 6]);
  expect(numeroDe("/nada")).toBe(0);
});

test("los extremos: la portada no tiene anterior y Contacto no tiene siguiente", () => {
  expect(anterior("/")).toBeNull();
  expect(siguiente("/")?.ruta).toBe("/work");
  expect(siguiente("/work")?.ruta).toBe("/lab");
  expect(anterior("/contact")?.ruta).toBe("/about");
  expect(siguiente("/contact")).toBeNull();
});

test("los proyectos son de Work: cuentan como su página y se leen en orden; el último sigue con Lab", () => {
  const rutas = PROYECTOS.map((p) => `/work/${p.slug}`);
  for (const r of rutas) { expect(numeroDe(r)).toBe(2); expect(capituloDe(r)).toBe("/work"); }
  expect(anterior(rutas[0])?.ruta).toBe("/work");
  expect(siguiente(rutas[0])?.ruta).toBe(rutas[1]);
  expect(anterior(rutas[1])?.ruta).toBe(rutas[0]);
  expect(siguiente(rutas.at(-1)!)?.ruta).toBe("/lab");
  expect(siguiente("/work/no-existe")).toBeNull();
  expect(numeroDe("/work/no-existe")).toBe(0);
});
