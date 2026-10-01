/*
  LA RUEDA QUE PASA PÁGINAS (spec §6). Un gesto = una página. El trackpad sigue mandando eventos ~1 s después de soltar
  (inercia): tras pasar, la rueda queda BLOQUEADA hasta un silencio de SILENCIO_MS sin eventos. El objeto vive a nivel de
  módulo en el cliente (Pasador.tsx): el bloqueo sobrevive al cambio de página y la inercia que llega a la página nueva
  no la vuelve a pasar.
*/
export const UMBRAL_PX = 60;
export const SILENCIO_MS = 180;
export type Direccion = "siguiente" | "anterior";

export function crearRueda(umbral = UMBRAL_PX, silencio = SILENCIO_MS) {
  let acumulado = 0, ultimo = Number.NEGATIVE_INFINITY, bloqueada = false;
  return {
    evento(deltaY: number, t: number): Direccion | null {
      const pausa = t - ultimo;
      ultimo = t;
      if (bloqueada) {
        if (pausa < silencio) return null;
        bloqueada = false;
        acumulado = 0;
      }
      if (pausa >= silencio) acumulado = 0;
      acumulado += deltaY;
      if (Math.abs(acumulado) < umbral) return null;
      const d: Direccion = acumulado > 0 ? "siguiente" : "anterior";
      acumulado = 0;
      bloqueada = true;
      return d;
    },
  };
}

/** Líneas (Firefox con ratón, deltaMode 1) y páginas (deltaMode 2) a píxeles. */
export function normalizarDelta(deltaY: number, deltaMode: number, altoVentana: number): number {
  return deltaMode === 1 ? deltaY * 16 : deltaMode === 2 ? deltaY * altoVentana : deltaY;
}
