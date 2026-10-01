import { test, expect } from "bun:test";
import { ordenDeLectura, escalon, duracionEntrada, duracionSalida } from "../../lib/coreografia";

test("orden de lectura de la portada: la grande y la de arriba a la derecha, luego la fila de abajo", () => {
  expect(ordenDeLectura([
    { id: "lab", top: 470, left: 1180 }, { id: "work", top: 64, left: 800 },
    { id: "about", top: 470, left: 800 }, { id: "nombre", top: 64, left: 30 },
  ])).toEqual(["nombre", "work", "about", "lab"]);
});

test("tolera desalineaciones pequeñas dentro de una fila; la tira se lee de arriba abajo", () => {
  expect(ordenDeLectura([{ id: "b", top: 110, left: 500 }, { id: "a", top: 100, left: 20 }])).toEqual(["a", "b"]);
  expect(ordenDeLectura([{ id: "2", top: 900, left: 16 }, { id: "1", top: 70, left: 16 }])).toEqual(["1", "2"]);
});

test("escalón: nada con una viñeta; acotado con muchas", () => {
  expect(escalon(1, 50, 240)).toBe(0);
  expect(escalon(7, 50, 240)).toBe(40);
});

test("una entrada dura unos 0,7 s con cuatro viñetas y nunca más de 0,8 s; una salida, menos de 0,34 s", () => {
  expect(duracionEntrada(4)).toBeGreaterThanOrEqual(600);
  expect(duracionEntrada(4)).toBeLessThanOrEqual(750);
  expect(duracionEntrada(12)).toBeLessThanOrEqual(800);
  expect(duracionSalida(12)).toBeLessThanOrEqual(340);
});
