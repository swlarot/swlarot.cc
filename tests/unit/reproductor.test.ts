import { test, expect } from "bun:test";
import { crearReproductor, type VideoMinimo } from "../../lib/reproductor";

function video(fuente: string): VideoMinimo & { reproduciendo: boolean } {
  return {
    src: "", dataset: { fuente }, reproduciendo: false, currentTime: 3,
    async play() { this.reproduciendo = true; },
    pause() { this.reproduciendo = false; },
  };
}

test("en reposo no hay fuente: el src se pone al primer uso, no antes", async () => {
  const r = crearReproductor();
  const v = video("/a.mp4");
  expect(v.src).toBe("");
  await r.reproducir(v);
  expect(v.src).toBe("/a.mp4");
  expect(v.reproduciendo).toBe(true);
});

test("uno a la vez: reproducir otro pausa el anterior", async () => {
  const r = crearReproductor();
  const a = video("/a.mp4"), b = video("/b.mp4");
  await r.reproducir(a);
  await r.reproducir(b);
  expect(a.reproduciendo).toBe(false);
  expect(b.reproduciendo).toBe(true);
  expect(r.actual()).toBe(b);
});

test("pausar deja de ser el actual; pausar uno que no suena no toca al que suena", async () => {
  const r = crearReproductor();
  const a = video("/a.mp4"), b = video("/b.mp4");
  await r.reproducir(a);
  r.pausar(b);
  expect(a.reproduciendo).toBe(true);
  r.pausar(a);
  expect(a.reproduciendo).toBe(false);
  expect(r.actual()).toBeNull();
});

test("si el navegador rechaza play (sin gesto, ahorro de datos), no queda como actual y no lanza", async () => {
  const r = crearReproductor();
  const v = { ...video("/a.mp4"), play: () => Promise.reject(new Error("NotAllowedError")) };
  expect(await r.reproducir(v)).toBe(false);
  expect(r.actual()).toBeNull();
});
