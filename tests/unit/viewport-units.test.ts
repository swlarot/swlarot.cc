import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";

/*
  ⚑ NINGÚN `svh`/`dvh`/`lvh` SIN SU `vh` DELANTE (lección del 22/09/2026 en vorluno.dev: en Safari iOS ≤ 15.3, Chrome/WebView
  ≤ 107, Firefox ≤ 100 y Samsung Internet ≤ 20 la declaración entera se descarta y la altura se queda en 0).
*/
const CSS = readFileSync(new URL("../../app/globals.css", import.meta.url), "utf8");

function reglas(css: string): { selector: string; cuerpo: string }[] {
  const fuera: { selector: string; cuerpo: string }[] = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(css))) fuera.push({ selector: m[1].trim().split("\n").pop()!.trim(), cuerpo: m[2] });
  return fuera;
}
const MODERNA = /([a-z-]+)\s*:\s*[^;]*\b\d*\.?\d+(svh|dvh|lvh|svw|dvw|lvw)\b[^;]*/g;

test("cada svh/dvh/lvh lleva su respaldo en vh en la misma regla", () => {
  const sinRed: string[] = [];
  for (const { selector, cuerpo } of reglas(CSS)) {
    const declaraciones = cuerpo.split(";").map((d) => d.trim()).filter(Boolean);
    declaraciones.forEach((d, i) => {
      MODERNA.lastIndex = 0;
      const m = MODERNA.exec(d);
      if (!m) return;
      const prop = m[1];
      const hayRespaldo = declaraciones.slice(0, i).some((x) => new RegExp(`^${prop}\\s*:`).test(x) && /\b\d*\.?\d+(vh|vw)\b/.test(x) && !/\b\d*\.?\d+(svh|dvh|lvh|svw|dvw|lvw)\b/.test(x));
      if (!hayRespaldo) sinRed.push(`${selector} { ${d} }`);
    });
  }
  expect(sinRed).toEqual([]);
});
