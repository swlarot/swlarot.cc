import { test, expect } from "bun:test";
import { existsSync } from "node:fs";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { OG_PAGINAS, ogImagen } from "../../lib/og";
import { TODAS } from "../../lib/libro";

test("una imagen OG por página del libro y por proyecto, en los dos idiomas, commiteada en public/og", () => {
  expect(OG_PAGINAS.map((p) => p.ruta).sort()).toEqual(TODAS.map((p) => p.ruta).sort());
  expect(OG_PAGINAS).toHaveLength(6 + PROYECTOS.length);
  for (const p of OG_PAGINAS) for (const i of ["en", "es"] as const) {
    expect(ogImagen(i, p.ruta)).toBe(`/og/${p.id}-${i}.png`);
    expect(existsSync(new URL(`../../public${ogImagen(i, p.ruta)}`, import.meta.url)), `${p.id}-${i}`).toBe(true);
  }
});
