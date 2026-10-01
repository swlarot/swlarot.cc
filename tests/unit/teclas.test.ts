import { test, expect } from "bun:test";
import { sentidoDeTecla } from "../../lib/teclas";

const base = { altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, interactivo: false, repeat: false };

test("flechas, AvPág/RePág y espacio", () => {
  expect(sentidoDeTecla({ ...base, key: "ArrowRight" })).toBe("siguiente");
  expect(sentidoDeTecla({ ...base, key: "ArrowDown" })).toBe("siguiente");
  expect(sentidoDeTecla({ ...base, key: "PageDown" })).toBe("siguiente");
  expect(sentidoDeTecla({ ...base, key: " " })).toBe("siguiente");
  expect(sentidoDeTecla({ ...base, key: " ", shiftKey: true })).toBe("anterior");
  expect(sentidoDeTecla({ ...base, key: "ArrowLeft" })).toBe("anterior");
  expect(sentidoDeTecla({ ...base, key: "PageUp" })).toBe("anterior");
});

test("con modificadores, dentro de un control o con otra tecla: nada", () => {
  expect(sentidoDeTecla({ ...base, key: "ArrowRight", metaKey: true })).toBeNull();
  expect(sentidoDeTecla({ ...base, key: "ArrowRight", ctrlKey: true })).toBeNull();
  expect(sentidoDeTecla({ ...base, key: "ArrowRight", altKey: true })).toBeNull();
  expect(sentidoDeTecla({ ...base, key: "ArrowRight", shiftKey: true })).toBeNull();
  expect(sentidoDeTecla({ ...base, key: "ArrowRight", interactivo: true })).toBeNull();
  expect(sentidoDeTecla({ ...base, key: "a" })).toBeNull();
});

test("una tecla mantenida (repetición) no pasa más páginas", () => {
  expect(sentidoDeTecla({ ...base, key: "ArrowRight", repeat: true })).toBeNull();
});
