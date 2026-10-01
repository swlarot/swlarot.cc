import { test, expect } from "bun:test";
import { crearLimitador } from "../../lib/limitador";

test("como mucho una vez cada 120 ms", () => {
  const pasa = crearLimitador(120);
  expect([pasa(0), pasa(50), pasa(119), pasa(120), pasa(200), pasa(260)]).toEqual([true, false, false, true, false, true]);
});
