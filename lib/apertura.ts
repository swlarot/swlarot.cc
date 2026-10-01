/*
  ABRIR UN PROYECTO (spec §3 y §6): la viñeta de /work crece hasta la pantalla y se convierte en /work/<slug>; al volver, se
  encoge a su sitio. Aquí, en puro, el recorte de partida y los tiempos; el DOM vive en components/libro/apertura-dom.ts.
*/
export type Rect = { top: number; left: number; right: number; bottom: number };

export const TIEMPOS_APERTURA = { abrirMs: 600, cerrarMs: 520, contenidoDesdeMs: 220 } as const;

const px = (n: number) => `${Math.max(0, Math.round(n))}px`;

/** `clip-path: inset(...)` que deja ver solo el rectángulo `r` dentro de una ventana de `ancho`×`alto`. */
export function insetDesde(r: Rect, { ancho, alto }: { ancho: number; alto: number }): string {
  return `inset(${px(r.top)} ${px(ancho - r.right)} ${px(alto - r.bottom)} ${px(r.left)})`;
}

/**
 * El mismo recorte, pero dentro de la caja de la página que llega (`clip-path` se aplica a ella): en escritorio mide la
 * ventana; en la tira es más alta (height: auto). Se asume la página arriba del todo al llegar (Next vuelve al inicio).
 */
export function insetEnPagina(r: Rect, pagina: { left: number; ancho: number; alto: number }): string {
  return insetDesde({ top: r.top, left: r.left - pagina.left, right: r.right - pagina.left, bottom: r.bottom }, { ancho: pagina.ancho, alto: pagina.alto });
}

/** El slug si la ruta interna es la de un proyecto (/work/<slug>); null si no. */
export function slugDeProyecto(ruta: string): string | null {
  const m = /^\/work\/([^/]+)$/.exec(ruta);
  return m ? m[1] : null;
}
