import { test, expect } from "bun:test";
import { EMPLEOS, ESTUDIOS, CERTIFICACIONES, STACK, TITULAR, mes, periodo } from "../../lib/trayectoria";

test("los cinco empleos en el orden de LinkedIn: el vigente primero, luego por fecha de fin", () => {
  expect(EMPLEOS.map((e) => e.id)).toEqual(["vorluno", "oruslabs", "urbis", "ancernet", "caceres"]);
  const fin = EMPLEOS.map((e) => e.hasta ?? "9999-12");
  expect([...fin].sort().reverse()).toEqual(fin);
});

test("cada empleo con los mismos logros en los dos idiomas (2 a 4) y sin datos privados", () => {
  for (const e of EMPLEOS) {
    expect(e.logros.en.length, e.id).toBe(e.logros.es.length);
    expect(e.logros.es.length).toBeGreaterThanOrEqual(2);
    expect(e.logros.es.length).toBeLessThanOrEqual(4);
    for (const l of [...e.logros.en, ...e.logros.es, e.donde]) expect(l, e.id).not.toMatch(/@\w+\.\w+|Calle|Barrio/);
  }
});

test("estudios, las cuatro certificaciones técnicas y el stack con C#/.NET", () => {
  expect(ESTUDIOS).toHaveLength(2);
  expect(ESTUDIOS[0].enCurso).toBe(true);
  expect(CERTIFICACIONES.map((c) => c.nombre)).toEqual(["Claude Code in Action", ".NET Avanzado", "AI for App Building", "Google AI"]);
  expect(STACK.map((s) => s.items).join(" ")).toContain("C#");
  expect(TITULAR.en).toContain("Founder of Vorluno");
});

test("los meses en los dos idiomas y el «hasta hoy»", () => {
  expect(mes("en", "2025-12")).toBe("Dec 2025");
  expect(mes("es", "2025-09")).toBe("sept. 2025");
  expect(periodo("en", "2025-12", null)).toBe("Dec 2025 – present");
  expect(periodo("es", "2024-01", "2025-12")).toBe("ene. 2024 – dic. 2025");
});

test("el CV imprimible y About leen la misma fuente", async () => {
  const fuenteCv = await Bun.file(new URL("../../app/[idioma]/cv/page.tsx", import.meta.url)).text();
  const fuenteAbout = await Bun.file(new URL("../../app/[idioma]/about/page.tsx", import.meta.url)).text();
  for (const f of [fuenteCv, fuenteAbout]) expect(f).toContain('from "@/lib/trayectoria"');
  expect(fuenteCv).toMatch(/EMPLEOS\.map/);
});
