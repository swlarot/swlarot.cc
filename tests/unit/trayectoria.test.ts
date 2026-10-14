import { test, expect } from "bun:test";
import { EMPLEOS, ESTUDIOS, CERTIFICACIONES, HACKATONES, STACK, TITULAR, mes, periodo, periodoDe } from "../../lib/trayectoria";

test("los seis puestos en el orden del CV: el vigente primero, luego por fecha de fin, y el freelance sin fechas al final", () => {
  expect(EMPLEOS.map((e) => e.id)).toEqual(["vorluno", "oruslabs", "urbis", "ancer", "clau", "fiverr"]);
  const conFechas = EMPLEOS.filter((e) => !e.puntual);
  const fin = conFechas.map((e) => e.hasta ?? "9999-12");
  expect([...fin].sort().reverse()).toEqual(fin);
  expect(EMPLEOS.at(-1)?.puntual?.es).toBe("Proyectos puntuales");
});

test("cada puesto con los mismos logros en los dos idiomas (1 a 4) y sin datos privados", () => {
  for (const e of EMPLEOS) {
    expect(e.logros.en.length, e.id).toBe(e.logros.es.length);
    expect(e.logros.es.length).toBeGreaterThanOrEqual(1);
    expect(e.logros.es.length).toBeLessThanOrEqual(4);
    // ni correos, ni direcciones, ni el teléfono del CV (vive solo en el PDF)
    for (const l of [...e.logros.en, ...e.logros.es, e.donde]) expect(l, e.id).not.toMatch(/@\w+\.\w+|Calle|Barrio|\+507|\d{4}-\d{4}/);
  }
});

test("las fechas del CV de 13/10/2026", () => {
  const por = Object.fromEntries(EMPLEOS.map((e) => [e.id, e]));
  expect(periodoDe("en", por.vorluno)).toBe("Jul 2025 – present");
  expect(periodoDe("es", por.oruslabs)).toBe("ene. 2026 – sept. 2026");
  expect(periodoDe("en", por.urbis)).toBe("Apr 2025 – Dec 2025");
  expect(periodoDe("en", por.ancer)).toBe("Oct 2024 – Mar 2025");
  expect(periodoDe("en", por.clau)).toBe("Jan 2023 – Oct 2024");
  expect(periodoDe("en", por.fiverr)).toBe("One-off projects");
});

test("el titular es el del CV, sin «Founder» ni «Staff / Senior»", () => {
  expect(TITULAR.en).toStartWith("Full Stack Engineer");
  expect(TITULAR.es).toStartWith("Full Stack Engineer");
  expect(TITULAR.en).not.toMatch(/Founder|Staff|Senior/);
});

test("estudios, las dos finales, las cuatro certificaciones técnicas y el stack con C#/.NET", () => {
  expect(ESTUDIOS).toHaveLength(2);
  expect(ESTUDIOS[0].enCurso).toBe(true);
  expect(HACKATONES.map((h) => h.nombre)).toEqual(["Copiloto TVN", "Amparo"]);
  for (const h of HACKATONES) expect(h.enlace).toStartWith("https://");
  expect(CERTIFICACIONES.map((c) => c.nombre)).toEqual(["Claude Code in Action", ".NET Avanzado", "AI for App Building", "Google AI"]);
  expect(STACK.map((s) => s.items).join(" ")).toContain("C#");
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
