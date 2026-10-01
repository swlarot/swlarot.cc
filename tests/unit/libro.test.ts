import { test, expect } from "bun:test";
import { PAGINAS, numeroDe, siguiente, anterior } from "../../lib/libro";

test("el libro: portada y Work, en ese orden", () => {
  expect(PAGINAS.map((p) => p.ruta)).toEqual(["/", "/work"]);
  expect(numeroDe("/work")).toBe(2);
  expect(siguiente("/")?.ruta).toBe("/work");
  expect(anterior("/work")?.ruta).toBe("/");
  expect(siguiente("/work")).toBeNull();
  expect(anterior("/")).toBeNull();
  expect(numeroDe("/nada")).toBe(0);
});
