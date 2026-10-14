import { test, expect } from "bun:test";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { ENCUADRES } from "../../lib/encuadres";

test("cada proyecto de /work tiene su encuadre, y nada más", () => {
  expect(Object.keys(ENCUADRES).sort()).toEqual(PROYECTOS.map((p) => p.slug).sort());
});

test("los encuadres son fracciones válidas: la ventana cae dentro del póster y lo acerca", () => {
  for (const [slug, e] of Object.entries(ENCUADRES)) {
    for (const v of [e.x, e.y]) expect(v >= 0 && v <= 1, slug).toBe(true);
    // menos de 0,3 pixelaría el póster de 1440; más de 0,6 ya es lo que enseñaba `cover`
    expect(e.ancho >= 0.3 && e.ancho <= 0.6, slug).toBe(true);
  }
});
