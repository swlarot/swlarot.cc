import { crearMotor } from "@/lib/sonido";
import { leerPreferencia, guardarPreferencia, type Preferencia } from "@/lib/preferencia";
import { vibrar } from "@/lib/vibrar";

/*
  EL SONIDO EN EL CLIENTE: un motor y una preferencia por pestaña, compartidos por la entrada, el interruptor y el pasador.
  `leer` es el snapshot de useSyncExternalStore; `leerServidor` devuelve undefined, así la entrada nunca va en el HTML del
  servidor (sin JavaScript no hay entrada, y nada queda tapado).
*/
export const motor = crearMotor(() => new AudioContext());
const oyentes = new Set<() => void>();
let preferencia: Preferencia | null | undefined;
const almacen = () => window.localStorage;

export function suscribir(f: () => void): () => void {
  oyentes.add(f);
  return () => { oyentes.delete(f); };
}
export function leer(): Preferencia | null {
  if (preferencia === undefined) preferencia = leerPreferencia(almacen);
  return preferencia;
}
export const leerServidor = (): undefined => undefined;

/** La primera página que cargó esta pestaña (se fija al cargar este módulo). La entrada solo se muestra ahí: quien llega
 *  primero a /work y pasa luego a la portada no la ve a mitad de visita. */
export const PRIMERA_RUTA = typeof window === "undefined" ? null : window.location.pathname;

/** Llamar SOLO desde un gesto (clic o tecla): encender desbloquea el audio. */
export function elegir(p: Preferencia): void {
  preferencia = p;
  guardarPreferencia(almacen, p);
  motor.fijarActivo(p === "on");
  if (p === "on") motor.desbloquear();
  for (const f of oyentes) f();
}

/** Pasar página: la hoja y, en el teléfono, un toque — solo si el sonido está encendido. */
export function alPasarPagina(): void { if (motor.tocar("papel")) vibrar(10); }
/** Abrir una viñeta-enlace: el sello. */
export function alAbrir(): void { if (motor.tocar("sello")) vibrar(10); }
