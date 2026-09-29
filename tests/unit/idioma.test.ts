import { test, expect } from "bun:test";
import { rutaEn, rutaInterna, alternas, esIdioma } from "../../lib/idioma";

test("rutaEn: inglés en la raíz, español bajo /es", () => {
  expect(rutaEn("en", "/")).toBe("/");
  expect(rutaEn("es", "/")).toBe("/es");
  expect(rutaEn("en", "/work")).toBe("/work");
  expect(rutaEn("es", "/work")).toBe("/es/work");
});

test("rutaInterna deshace rutaEn", () => {
  for (const ruta of ["/", "/work", "/work/niiko"]) {
    for (const idioma of ["en", "es"] as const) expect(rutaInterna(rutaEn(idioma, ruta))).toEqual({ idioma, ruta });
  }
  expect(rutaInterna("/esfera")).toEqual({ idioma: "en", ruta: "/esfera" });
});

test("alternas: canónica en el idioma actual, x-default en inglés", () => {
  expect(alternas("es", "/work")).toEqual({ canonical: "/es/work", languages: { en: "/work", es: "/es/work", "x-default": "/work" } });
});

test("esIdioma", () => {
  expect(esIdioma("es")).toBe(true);
  expect(esIdioma("fr")).toBe(false);
});
