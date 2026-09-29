import { test, expect } from "bun:test";
import { decidir } from "../../lib/rutas";

const H = "swlarot.cc";

test("la raíz y las rutas sin prefijo se reescriben a /en por dentro", () => {
  expect(decidir("/", H)).toEqual({ tipo: "reescribir", a: "/en" });
  expect(decidir("/work", H)).toEqual({ tipo: "reescribir", a: "/en/work" });
  expect(decidir("/esfera", H)).toEqual({ tipo: "reescribir", a: "/en/esfera" });
});

test("el español sigue tal cual", () => {
  expect(decidir("/es", H)).toEqual({ tipo: "seguir" });
  expect(decidir("/es/work", H)).toEqual({ tipo: "seguir" });
});

test("/en pedido desde fuera → 308 a la ruta sin prefijo", () => {
  expect(decidir("/en", H)).toEqual({ tipo: "redirigir", a: "/" });
  expect(decidir("/en/work", H)).toEqual({ tipo: "redirigir", a: "/work" });
});

test("www → la raíz del dominio, conservando la ruta", () => {
  expect(decidir("/es/work", "www.swlarot.cc")).toEqual({ tipo: "redirigir", a: "https://swlarot.cc/es/work" });
});

test("archivos y /_next siguen", () => {
  expect(decidir("/robots.txt", H)).toEqual({ tipo: "seguir" });
  expect(decidir("/_next/static/x.js", H)).toEqual({ tipo: "seguir" });
});
