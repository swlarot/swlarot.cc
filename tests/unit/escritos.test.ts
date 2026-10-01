import { test, expect } from "bun:test";
import { NOTAS_LINKEDIN, fechaDeActividad, TEARDOWNS } from "../../lib/escritos";

test("siete notas de LinkedIn, con su enlace al post y en español", () => {
  expect(NOTAS_LINKEDIN).toHaveLength(7);
  for (const n of NOTAS_LINKEDIN) {
    expect(n.href).toBe(`https://www.linkedin.com/feed/update/urn:li:activity:${n.id}/`);
    expect(n.texto.length).toBeGreaterThan(30);
  }
});

test("la fecha de cada nota es la que lleva dentro su id de LinkedIn (hora de Panamá)", () => {
  expect(fechaDeActividad("7509044434026704896")).toBe("2026-09-24");
  for (const n of NOTAS_LINKEDIN) expect(fechaDeActividad(n.id), n.id).toBe(n.fecha);
});

test("de la más reciente a la más antigua", () => {
  const ids = NOTAS_LINKEDIN.map((n) => BigInt(n.id));
  expect([...ids].sort((a, b) => (a > b ? -1 : 1))).toEqual(ids);
});

test("los teardowns: las notas de los repos más los hilos propios de developers", () => {
  expect(TEARDOWNS).toBeGreaterThanOrEqual(22); // 18 notas de repos + 4 hilos al 01/10/2026
});
