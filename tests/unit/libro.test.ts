import { test, expect } from "bun:test";
import { PAGINAS, numeroDe, siguiente, anterior } from "../../lib/libro";

test("el libro arranca en la portada; sin página antes ni después (fase 0)", () => {
  expect(PAGINAS[0]).toEqual({ id: "portada", ruta: "/" });
  expect(numeroDe("/")).toBe(1);
  expect(anterior("/")).toBeNull();
  expect(siguiente("/")).toBeNull();
  expect(numeroDe("/nada")).toBe(0);
});
