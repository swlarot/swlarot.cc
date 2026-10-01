import { test, expect } from "bun:test";
import { paginasPdf, validarPdf } from "../../scripts/cv-pdf.ts";

const pdf = (n: number) => new TextEncoder().encode(`%PDF-1.4\n1 0 obj << /Type /Pages /Count ${n} >>\n` + Array.from({ length: n }, () => "<< /Type /Page >>").join("\n"));

test("cuenta las páginas de un PDF (sin confundir /Pages con /Page)", () => {
  expect(paginasPdf(pdf(1))).toBe(1);
  expect(paginasPdf(pdf(2))).toBe(2);
});

test("el CV no puede salir vacío ni pasar de dos páginas", () => {
  expect(() => validarPdf(new Uint8Array(), "cv.pdf")).toThrow(/vacío/);
  expect(() => validarPdf(pdf(3), "cv.pdf")).toThrow(/3 páginas/);
  expect(() => validarPdf(pdf(2), "cv.pdf")).not.toThrow();
});
