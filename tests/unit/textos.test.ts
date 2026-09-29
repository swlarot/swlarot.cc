import { test, expect } from "bun:test";
import { TEXTOS } from "../../lib/textos";

const claves = (o: unknown, p = ""): string[] =>
  typeof o === "string" ? [p] : Object.entries(o as object).flatMap(([k, v]) => claves(v, p ? `${p}.${k}` : k));
const valores = (o: unknown): string[] => (typeof o === "string" ? [o] : Object.values(o as object).flatMap(valores));

test("en y es tienen exactamente las mismas claves", () => {
  expect(claves(TEXTOS.es).sort()).toEqual(claves(TEXTOS.en).sort());
});

test("ningún texto vacío", () => {
  for (const idioma of ["en", "es"] as const) for (const v of valores(TEXTOS[idioma])) expect(v.trim().length).toBeGreaterThan(0);
});

// regla global de Jose: español neutro, jamás voseo rioplatense. `\p{L}` en vez de `\b`: `\b` no ve las tildes.
const VOSEO = /(?<!\p{L})(vos|dale|acá|allá|querés|tenés|podés|sabés|elegí|guardá|probá|andá|fijate|mirá|decime|hacé|poné|che|laburo)(?!\p{L})/iu;
test("el español no trae voseo", () => {
  for (const v of valores(TEXTOS.es)) expect(v).not.toMatch(VOSEO);
});

const BUZZ = /(?<!\p{L})(revolutionary|synergy|cutting-edge|world-class|seamless|revolucionario|sinergia|barato)(?!\p{L})/iu;
test("sin buzzwords", () => {
  for (const idioma of ["en", "es"] as const) for (const v of valores(TEXTOS[idioma])) expect(v).not.toMatch(BUZZ);
});
