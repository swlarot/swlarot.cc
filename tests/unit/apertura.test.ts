import { test, expect } from "bun:test";
import { insetDesde, insetEnPagina, slugDeProyecto } from "../../lib/apertura";

test("el recorte inicial es el rectángulo de la viñeta dentro de la ventana", () => {
  expect(insetDesde({ top: 100, left: 200, right: 500, bottom: 400 }, { ancho: 1280, alto: 720 })).toBe("inset(100px 780px 320px 200px)");
});

test("si la viñeta asoma fuera de la ventana, el recorte no es negativo", () => {
  expect(insetDesde({ top: -40, left: -10, right: 1300, bottom: 800 }, { ancho: 1280, alto: 720 })).toBe("inset(0px 0px 0px 0px)");
});

test("de qué proyecto viene una ruta (para encogerlo a su sitio al volver)", () => {
  expect(slugDeProyecto("/work/niiko")).toBe("niiko");
  expect(slugDeProyecto("/work")).toBeNull();
  expect(slugDeProyecto("/lab")).toBeNull();
});

test("en la tira la página es más alta que la ventana: el recorte se mide contra la página, no contra la ventana", () => {
  // viñeta tocada a 100–300 px de alto, en una página de 2300 px de alto y 400 de ancho (scroll arriba al llegar)
  expect(insetEnPagina({ top: 100, left: 16, right: 384, bottom: 300 }, { left: 0, ancho: 400, alto: 2300 })).toBe("inset(100px 16px 2000px 16px)");
});
