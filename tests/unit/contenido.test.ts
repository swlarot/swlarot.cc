import { test, expect } from "bun:test";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { absoluto, ORIGEN_MEDIOS } from "@vorluno/contenido/medios";
import { INSIGHTS } from "@vorluno/contenido/insights";
import { ORIGEN } from "@vorluno/contenido/origen";
import { INVENTARIO } from "@vorluno/contenido/inventario";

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


test("los 11 insights de vorluno.dev, con slug único", () => {
  expect(INSIGHTS).toHaveLength(11);
  expect(new Set(INSIGHTS.map((i) => i.slug)).size).toBe(11);
});

test("el origen en los dos idiomas: tres bloques y la firma", () => {
  for (const i of ["en", "es"] as const) {
    expect(ORIGEN[i].frases).toHaveLength(3);
    expect(ORIGEN[i].firma).toContain("José González");
  }
  expect(ORIGEN.es.frases.flat().join(" ")).toContain("Me cansé de las empresas");
});

test("el inventario lleva su fecha y las notas de ingeniería", () => {
  expect(INVENTARIO.asOf).toMatch(/^\d{4}-\d{2}-\d{2}/);
  expect(INVENTARIO.repos.filter((r) => r.proyecto === "notes").length).toBeGreaterThan(0);
});
