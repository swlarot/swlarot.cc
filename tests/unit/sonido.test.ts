import { test, expect } from "bun:test";
import { crearMotor, RECETAS, type Contexto } from "../../lib/sonido";

function contextoFalso() {
  const creados: string[] = [];
  const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
  const nodo = (tipo: string) => { creados.push(tipo); return { connect: (x: unknown) => x, gain: param(), frequency: param(), Q: param(), type: "", buffer: null, start() {}, stop() {} }; };
  let nuevos = 0;
  const fabrica = () => {
    nuevos++;
    return {
      currentTime: 0, sampleRate: 48000, state: "running", destination: {},
      resume: async () => {}, suspend: async () => {},
      createGain: () => nodo("gain"), createBiquadFilter: () => nodo("filtro"), createOscillator: () => nodo("osc"),
      createBufferSource: () => nodo("fuente"), createBuffer: (_c: number, n: number) => ({ getChannelData: () => new Float32Array(n) }),
    } as unknown as Contexto;
  };
  return { creados, fabrica, nuevos: () => nuevos };
}

test("apagado no suena; encendido y desbloqueado, sí, con su receta", () => {
  const f = contextoFalso();
  const m = crearMotor(f.fabrica);
  expect(m.tocar("sello")).toBe(false);
  m.fijarActivo(true);
  expect(m.tocar("sello")).toBe(false); // sin gesto aún: sin contexto
  m.desbloquear();
  expect(m.tocar("sello")).toBe(true);
  expect(f.creados).toContain("fuente");
  expect(f.creados).toContain("filtro");
  expect(f.creados).toContain("osc");
});

test("el contexto se crea una sola vez, en el primer desbloqueo", () => {
  const f = contextoFalso();
  const m = crearMotor(f.fabrica);
  expect(f.nuevos()).toBe(0);
  m.desbloquear(); m.desbloquear();
  expect(f.nuevos()).toBe(1);
});

test("los cuatro sonidos duran menos de 0,2 s", () => {
  for (const r of Object.values(RECETAS)) {
    expect(r.ataque + r.caida).toBeLessThan(0.2);
    if (r.ruido) expect(r.ruido.duracion).toBeLessThan(0.2);
    if (r.tono) expect(r.tono.duracion).toBeLessThan(0.2);
  }
});

test("si el navegador no puede crear el audio, desbloquear no lanza y tocar no suena (la entrada no se queda colgada)", () => {
  const m = crearMotor(() => { throw new Error("NotAllowedError"); });
  m.fijarActivo(true);
  expect(() => m.desbloquear()).not.toThrow();
  expect(m.tocar("boligrafo")).toBe(false);
  expect(m.estado).toBe("sin-contexto");
});
