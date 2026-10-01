import { test, expect } from "bun:test";
import { cuandoEn } from "../../lib/fechas";

test("en inglés, tal cual; en español, meses y estados traducidos", () => {
  expect(cuandoEn("en", "Apr 2026")).toBe("Apr 2026");
  expect(cuandoEn("es", "Apr 2026")).toBe("abr. 2026");
  expect(cuandoEn("es", "2026 · in production")).toBe("2026 · en producción");
  expect(cuandoEn("es", "Sep 2026 · in progress")).toBe("sept. 2026 · en curso");
});
