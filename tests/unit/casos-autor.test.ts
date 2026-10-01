import { test, expect } from "bun:test";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { CASOS_AUTOR, BLOQUES } from "../../lib/casos-autor";
import { ETIQUETAS_ES, etiquetaMedida } from "../../lib/medidas";

const VOSEO = /(?<!\p{L})(vos|dale|acá|allá|querés|tenés|podés|sabés|elegí|guardá|probá|andá|fijate|mirá|decime|hacé|poné|che|laburo)(?!\p{L})/iu;
// «barato» está en la lista ❌ de la marca (vorluno-selfcheck), también como juicio negativo
const BUZZ = /(?<!\p{L})(revolutionary|synergy|cutting-edge|world-class|seamless|game-changer|cheap|revolucionario|sinergia|disruptivo|barato|barata)(?!\p{L})/iu;

test("cada proyecto tiene su versión de autor en los dos idiomas: la línea, los tres bloques y la fuente de las cifras", () => {
  expect(Object.keys(CASOS_AUTOR).sort()).toEqual(PROYECTOS.map((p) => p.slug).sort());
  for (const p of PROYECTOS) {
    for (const i of ["en", "es"] as const) {
      const c = CASOS_AUTOR[p.slug][i];
      expect(c.linea.length, `${p.slug}.${i}.linea`).toBeGreaterThan(20);
      expect(c.linea.length, `${p.slug}.${i}.linea`).toBeLessThanOrEqual(110);
      for (const b of BLOQUES) {
        expect(c[b].length, `${p.slug}.${i}.${b}`).toBeGreaterThan(60);
        // caben en una viñeta de tres columnas a 1280×720 (lo verifica el e2e; esto avisa antes)
        expect(c[b].length, `${p.slug}.${i}.${b}`).toBeLessThanOrEqual(i === "en" ? 330 : 370);
      }
      expect(c.fuente.length, `${p.slug}.${i}.fuente`).toBeGreaterThan(8);
    }
  }
});

test("el español sin voseo y nada de buzzwords en ningún idioma", () => {
  for (const [slug, c] of Object.entries(CASOS_AUTOR)) {
    for (const v of Object.values(c.es)) expect(v, slug).not.toMatch(VOSEO);
    for (const i of ["en", "es"] as const) for (const v of Object.values(c[i])) expect(v, slug).not.toMatch(BUZZ);
  }
});

test("cada cifra medida tiene su etiqueta en español; en inglés queda tal cual", () => {
  for (const p of PROYECTOS) for (const m of p.medido) {
    expect(ETIQUETAS_ES[m.etiqueta], m.etiqueta).toBeDefined();
    expect(etiquetaMedida("en", m.etiqueta)).toBe(m.etiqueta);
    expect(etiquetaMedida("es", m.etiqueta)).toBe(ETIQUETAS_ES[m.etiqueta]);
  }
});
