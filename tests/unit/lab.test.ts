import { test, expect } from "bun:test";
import { PUBLICADOS, RETIRADOS } from "../../lib/lab";

test("lo publicado: seis piezas de vorluno.dev, cada una con su vídeo, su póster y su enlace", () => {
  expect(PUBLICADOS).toHaveLength(6);
  for (const p of PUBLICADOS) {
    expect(p.video.mp4, p.id).toMatch(/^\/video\/.+\.mp4$/);
    expect(p.video.posterSet.w720, p.id).toMatch(/^\/video\/.+\.(webp|jpg)$/);
    expect(p.href, p.id).toStartWith("https://vorluno.dev");
    for (const i of ["en", "es"] as const) expect(p.titulo[i].length).toBeGreaterThan(5);
  }
});

test("lo retirado: cinco piezas con su fecha, su porqué en los dos idiomas y la fuente (su ORIGEN.md)", () => {
  expect(RETIRADOS).toHaveLength(5);
  for (const r of RETIRADOS) {
    expect(r.fecha, r.id).toMatch(/^2026-\d{2}-\d{2}$/);
    expect(r.fuente, r.id).toContain("componentes");
    expect(r.fuente, r.id).toEndWith("ORIGEN.md");
    for (const i of ["en", "es"] as const) { expect(r.nombre[i].length).toBeGreaterThan(5); expect(r.porque[i].length).toBeGreaterThan(15); }
  }
  const fechas = RETIRADOS.map((r) => r.fecha);
  expect([...fechas].sort()).toEqual(fechas);
});
