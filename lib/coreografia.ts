/*
  LA COREOGRAFÍA DEL PASE (spec §6), en puro: el orden de lectura de un cómic y los tiempos. Salida: las viñetas se van en
  orden de lectura. Entrada: se trazan los bordes desde la esquina, entra el contenido y AL FINAL llega el personaje.
*/
export type Caja = { id: string; top: number; left: number };

/** Por filas (arriba→abajo) y, dentro de cada fila, de izquierda a derecha; misma fila si los bordes superiores difieren < tolerancia. */
export function ordenDeLectura(cajas: readonly Caja[], tolerancia = 24): string[] {
  const filas: Caja[][] = [];
  for (const c of [...cajas].sort((a, b) => a.top - b.top)) {
    const fila = filas.at(-1);
    if (fila && Math.abs(c.top - fila[0].top) < tolerancia) fila.push(c);
    else filas.push([c]);
  }
  return filas.flatMap((f) => f.sort((a, b) => a.left - b.left).map((c) => c.id));
}

export const TIEMPOS = {
  salidaMs: 200, escalonSalidaMs: 40, spreadSalidaMaxMs: 120,
  bordeMs: 240, contenidoDesdeMs: 140, contenidoMs: 200, escalonEntradaMs: 50, spreadEntradaMaxMs: 240,
  poseMs: 300, reducidoMs: 150,
} as const;

/** El escalón entre viñetas: `paso`, pero sin que el reparto total pase de `max`. */
export const escalon = (n: number, paso: number, max: number): number => (n > 1 ? Math.min(paso, max / (n - 1)) : 0);

export function duracionEntrada(n: number): number {
  const reparto = escalon(n, TIEMPOS.escalonEntradaMs, TIEMPOS.spreadEntradaMaxMs) * Math.max(0, n - 1);
  const finContenido = reparto + TIEMPOS.contenidoDesdeMs + TIEMPOS.contenidoMs;
  const finPose = reparto + TIEMPOS.bordeMs + TIEMPOS.poseMs;
  return Math.max(finContenido, finPose);
}

export function duracionSalida(n: number): number {
  return escalon(n, TIEMPOS.escalonSalidaMs, TIEMPOS.spreadSalidaMaxMs) * Math.max(0, n - 1) + TIEMPOS.salidaMs;
}
