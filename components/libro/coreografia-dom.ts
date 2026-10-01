import { ordenDeLectura, escalon, TIEMPOS } from "@/lib/coreografia";

/*
  La coreografía con la Web Animations API (spec §6), sin librerías. Se anima `translate`/`scale` (propiedades
  individuales), nunca `transform`: así no pisa el `transform` con que las poses ancladas se empalman con su borde.
*/
const REDUCIDO = "(prefers-reduced-motion: reduce)";
const EASE = "cubic-bezier(.22, 1, .36, 1)";

export function vinetasEnOrden(pagina: Element | null): HTMLElement[] {
  if (!pagina) return [];
  const els = [...pagina.querySelectorAll<HTMLElement>("[data-vineta]")].filter((el) => el.getClientRects().length > 0);
  const orden = ordenDeLectura(els.map((el, i) => { const r = el.getBoundingClientRect(); return { id: String(i), top: r.top, left: r.left }; }));
  return orden.map((id) => els[Number(id)]);
}

export function salir(pagina: Element | null): Promise<void> {
  if (!pagina) return Promise.resolve();
  const listo = () => undefined;
  if (matchMedia(REDUCIDO).matches) {
    return pagina.animate([{ opacity: 1 }, { opacity: 0 }], { duration: TIEMPOS.reducidoMs, fill: "forwards" }).finished.then(listo, listo);
  }
  const els = vinetasEnOrden(pagina);
  const paso = escalon(els.length, TIEMPOS.escalonSalidaMs, TIEMPOS.spreadSalidaMaxMs);
  return Promise.all(els.map((el, i) => el.animate(
    [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "0 -8px" }],
    { duration: TIEMPOS.salidaMs, delay: i * paso, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" },
  ).finished)).then(listo, listo);
}

/** `retrasoMs`: cuándo empieza el trazado de las viñetas (al abrir un proyecto, después de que la página empiece a crecer). */
export function entrar(pagina: Element | null, retrasoMs = 0): void {
  if (!pagina) return;
  if (matchMedia(REDUCIDO).matches) {
    pagina.animate([{ opacity: 0 }, { opacity: 1 }], { duration: TIEMPOS.reducidoMs, fill: "backwards" });
    return;
  }
  const els = vinetasEnOrden(pagina);
  const paso = escalon(els.length, TIEMPOS.escalonEntradaMs, TIEMPOS.spreadEntradaMaxMs);
  els.forEach((el, i) => {
    const t0 = retrasoMs + i * paso;
    el.querySelector(".vineta-borde")?.animate([{ clipPath: "inset(0 100% 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: TIEMPOS.bordeMs, delay: t0, easing: EASE, fill: "backwards" });
    el.querySelector(".vineta-contenido")?.animate([{ opacity: 0, translate: "0 6px" }, { opacity: 1, translate: "0 0" }], { duration: TIEMPOS.contenidoMs, delay: t0 + TIEMPOS.contenidoDesdeMs, easing: EASE, fill: "backwards" });
  });
  const inicioPose = retrasoMs + paso * Math.max(0, els.length - 1) + TIEMPOS.bordeMs;
  for (const p of pagina.querySelectorAll<HTMLElement>("[data-pose]")) {
    if (p.getClientRects().length === 0) continue;
    p.animate(
      [{ opacity: 0, translate: "0 14px", scale: "0.97" }, { opacity: 1, translate: "0 -3px", scale: "1.005", offset: 0.7 }, { opacity: 1, translate: "0 0", scale: "1" }],
      { duration: TIEMPOS.poseMs, delay: inicioPose, easing: EASE, fill: "backwards" },
    );
  }
}
