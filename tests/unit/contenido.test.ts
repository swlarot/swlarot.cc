import { test, expect } from "bun:test";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { absoluto, ORIGEN_MEDIOS } from "@vorluno/contenido/medios";

test("seis proyectos con slug único y póster servible desde vorluno.dev", () => {
  expect(PROYECTOS).toHaveLength(6);
  expect(new Set(PROYECTOS.map((p) => p.slug)).size).toBe(6);
  for (const p of PROYECTOS) {
    expect(absoluto(p.video.posterSet.w720)).toStartWith(`${ORIGEN_MEDIOS}/video/`);
    expect(absoluto(p.video.posterSet.w1440)).toStartWith(`${ORIGEN_MEDIOS}/video/`);
  }
});

test("absoluto no toca una URL que ya es absoluta", () => {
  expect(absoluto("https://x.dev/a.jpg")).toBe("https://x.dev/a.jpg");
});
