import { insetEnPagina, TIEMPOS_APERTURA, type Rect } from "@/lib/apertura";

/*
  Abrir y cerrar un proyecto con la Web Animations API. Abrir: la página nueva entera se recorta (clip-path) al rectángulo de
  la viñeta que se tocó y crece hasta la ventana. Cerrar: una hoja de papel con borde de tinta, a pantalla completa, se encoge
  hasta la viñeta del proyecto en /work y se va. Con movimiento reducido no se llama a ninguna de las dos (queda el fundido de siempre).
*/
// curva de entrada y salida: con la de las viñetas (.22, 1, .36, 1) el crecimiento se hacía casi entero en los primeros 150 ms y no se leía
const EASE = "cubic-bezier(.65, 0, .35, 1)";

export function crecerDesde(pagina: Element | null, rect: Rect): void {
  if (!pagina) return;
  const p = pagina.getBoundingClientRect();
  pagina.animate([{ clipPath: insetEnPagina(rect, { left: p.left, ancho: p.width, alto: p.height }) }, { clipPath: "inset(0px 0px 0px 0px)" }], { duration: TIEMPOS_APERTURA.abrirMs, easing: EASE, fill: "backwards" });
}

export function encogerHasta(vineta: Element): void {
  const hoja = document.createElement("div");
  hoja.className = "hoja-cierre";
  hoja.setAttribute("data-cierre", "");
  hoja.setAttribute("aria-hidden", "true");
  document.body.append(hoja);
  const r = vineta.getBoundingClientRect();
  // se anima la geometría (un solo elemento fijo, sin hijos: el coste de maquetarlo es mínimo) para que el borde de tinta
  // siga al borde de la hoja; con clip-path el borde quedaría recortado
  const desde = { top: "0px", left: "0px", width: `${innerWidth}px`, height: `${innerHeight}px` };
  const hasta = { top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px` };
  const a = hoja.animate(
    [{ ...desde, opacity: 1 }, { ...hasta, opacity: 1, offset: 0.82 }, { ...hasta, opacity: 0 }],
    { duration: TIEMPOS_APERTURA.cerrarMs + 120, easing: EASE, fill: "forwards" },
  );
  const quitar = () => hoja.remove();
  a.finished.then(quitar, quitar);
}
