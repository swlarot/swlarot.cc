import { test, expect } from "bun:test";
import { leerPreferencia, guardarPreferencia, LLAVE } from "../../lib/preferencia";

const memoria = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const bloqueado = () => { throw new DOMException("bloqueado", "SecurityError"); };

test("guarda y lee on/off; cualquier otra cosa es «sin elegir»", () => {
  const a = memoria();
  expect(leerPreferencia(() => a)).toBeNull();
  expect(guardarPreferencia(() => a, "on")).toBe(true);
  expect(leerPreferencia(() => a)).toBe("on");
  a.setItem(LLAVE, "quizá");
  expect(leerPreferencia(() => a)).toBeNull();
});

test("con el almacenamiento bloqueado no lanza: se vuelve a preguntar", () => {
  expect(leerPreferencia(bloqueado)).toBeNull();
  expect(guardarPreferencia(bloqueado, "off")).toBe(false);
});
