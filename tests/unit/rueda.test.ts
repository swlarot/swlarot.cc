import { test, expect } from "bun:test";
import { crearRueda, normalizarDelta, type Direccion } from "../../lib/rueda";

test("un gesto de trackpad con inercia pasa UNA sola página", () => {
  const r = crearRueda();
  const salidas: (Direccion | null)[] = [];
  let t = 0;
  for (let i = 0; i < 60; i++) { t += 16; salidas.push(r.evento(Math.max(1, 48 * 0.93 ** i), t)); }
  expect(salidas.filter(Boolean)).toEqual(["siguiente"]);
});

test("tras un silencio, un gesto nuevo vuelve a pasar", () => {
  const r = crearRueda();
  let t = 0;
  for (let i = 0; i < 20; i++) { t += 16; r.evento(40, t); }
  t += 400;
  const salidas: (Direccion | null)[] = [];
  for (let i = 0; i < 5; i++) { t += 16; salidas.push(r.evento(30, t)); }
  expect(salidas.filter(Boolean)).toEqual(["siguiente"]);
});

test("movimientos pequeños no pasan y se olvidan tras una pausa", () => {
  const r = crearRueda();
  expect(r.evento(30, 0)).toBeNull();
  expect(r.evento(20, 16)).toBeNull();
  expect(r.evento(15, 400)).toBeNull(); // 30 + 20 + 15 superaría el umbral, pero la pausa reinició la cuenta
});

test("hacia arriba = anterior", () => {
  const r = crearRueda();
  expect(r.evento(-40, 0)).toBeNull();
  expect(r.evento(-40, 16)).toBe("anterior");
});

test("normalizarDelta: líneas (Firefox) y páginas a píxeles", () => {
  expect(normalizarDelta(3, 1, 900)).toBe(48);
  expect(normalizarDelta(1, 2, 900)).toBe(900);
  expect(normalizarDelta(100, 0, 900)).toBe(100);
});
