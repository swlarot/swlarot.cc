/*
  LOS VÍDEOS DEL LIBRO (plan 2, Global Constraints): nunca en marcha en reposo y uno a la vez. El `src` se pone al primer
  uso —no antes—, así una página con varios vídeos no descarga nada hasta que alguien mira uno. Sin DOM: se prueba en bun.
*/
export type VideoMinimo = { src: string; dataset: { fuente?: string }; currentTime: number; play(): Promise<void>; pause(): void };

export function crearReproductor() {
  let actual: VideoMinimo | null = null;
  return {
    actual: () => actual,
    /** Pone la fuente si aún no la tiene, pausa el anterior y reproduce. Devuelve si arrancó. */
    async reproducir(v: VideoMinimo): Promise<boolean> {
      if (!v.src && v.dataset.fuente) v.src = v.dataset.fuente;
      if (actual && actual !== v) actual.pause();
      actual = v;
      try {
        await v.play();
        return true;
      } catch {
        if (actual === v) actual = null; // rechazado (sin gesto, ahorro de datos): no se reintenta solo
        return false;
      }
    },
    pausar(v: VideoMinimo): void {
      v.pause();
      if (actual === v) actual = null;
    },
  };
}

export type Reproductor = ReturnType<typeof crearReproductor>;
