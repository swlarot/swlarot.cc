"use client";
import { useEffect, useLayoutEffect } from "react";
import { useRouter } from "next/navigation";
import { crearRueda, normalizarDelta, type Direccion } from "@/lib/rueda";
import { sentidoDeTecla } from "@/lib/teclas";
import { siguiente, anterior } from "@/lib/libro";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { salir, entrar, vinetasEnOrden } from "./libro/coreografia-dom";
import { crecerDesde, encogerHasta } from "./libro/apertura-dom";
import { slugDeProyecto, TIEMPOS_APERTURA, type Rect } from "@/lib/apertura";
import { alPasarPagina } from "./sonido/estado";

/*
  EL PASADOR DE PÁGINAS (spec §6). Rueda o teclas → salida (las viñetas se van en orden de lectura) → router.push → la
  página nueva monta su Pasador, ve `llegada` y hace la entrada antes del primer pintado. Primera carga: sin animación (el
  HTML del servidor se ve tal cual: nada puede quedar escondido). En la tira (teléfono, pantallas bajas) no toma la rueda ni
  las teclas. Con un diálogo modal abierto (la entrada) tampoco. En reposo: solo listeners, cero escrituras al DOM.
*/
const rueda = crearRueda(); // a nivel de módulo: el bloqueo por inercia sobrevive al cambio de página
let llegada: Direccion | null = null;
/** Abrir un proyecto: el rectángulo de la viñeta que se tocó en /work, para que la página nueva crezca desde ahí. */
let abriendo: Rect | null = null;
/** La ruta de la página montada: la siguiente sabe de dónde viene (volver de un proyecto = encogerlo a su viñeta). */
let rutaActual: string | null = null;
const REDUCIDO = "(prefers-reduced-motion: reduce)";
const TIRA = "(max-width: 899px), (max-height: 599px), (hover: none) and (pointer: coarse)"; // la misma condición que el CSS
const MODAL = '[aria-modal="true"]';
const INTERACTIVO = "input, textarea, select, button, video, summary, [role=slider], [contenteditable]";

export function Pasador({ ruta, idioma }: { ruta: string; idioma: Idioma }) {
  const router = useRouter();

  useLayoutEffect(() => {
    if (rutaActual === ruta) return; // el segundo montaje del modo estricto, o el cambio de idioma: no llegó nada nuevo
    const previa = rutaActual;
    rutaActual = ruta;
    const pagina = document.querySelector("[data-pagina]");
    const reducido = matchMedia(REDUCIDO).matches;
    if (abriendo) { // se abrió un proyecto: la página crece desde su viñeta y, dentro, se trazan las del caso
      const r = abriendo;
      abriendo = null; llegada = null;
      if (!reducido) crecerDesde(pagina, r);
      entrar(pagina, reducido ? 0 : TIEMPOS_APERTURA.contenidoDesdeMs);
      pagina?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
      return;
    }
    const slug = previa ? slugDeProyecto(previa) : null;
    const vineta = ruta === "/work" && slug ? pagina?.querySelector<HTMLElement>(`a[data-vineta][href$="/work/${slug}"]`) : null;
    if (vineta) { // se vuelve de un proyecto (atrás, ←, o la nav): la hoja se encoge hasta su viñeta y el foco queda ahí
      if (llegada) { llegada = null; entrar(pagina); }
      if (!reducido) encogerHasta(vineta);
      vineta.focus({ preventScroll: true });
      return;
    }
    if (!llegada) return;
    llegada = null;
    entrar(pagina);
    pagina?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const sig = siguiente(ruta), ant = anterior(ruta);
    if (sig) router.prefetch(rutaEn(idioma, sig.ruta));
    if (ant) router.prefetch(rutaEn(idioma, ant.ruta));
    let pasando = false;
    let vivo = true; // la limpieza lo apaga: un pase que termina su salida en una página ya desmontada no navega
    let seguridad: ReturnType<typeof setTimeout> | undefined;

    const pasar = async (d: Direccion) => {
      const destino = d === "siguiente" ? sig : ant;
      if (!destino || pasando) return;
      pasando = true;
      alPasarPagina();
      const antes = location.pathname;
      await salir(document.querySelector("[data-pagina]"));
      if (!vivo || location.pathname !== antes) return; // se fue por otro lado (nav, «atrás») durante la salida
      llegada = d;
      router.push(rutaEn(idioma, destino.ruta));
      // red de seguridad: si la navegación tarda más de 3 s (red lenta), la página vieja vuelve a verse en vez de quedarse
      // en blanco. `llegada` se conserva: cuando la nueva por fin llegue, hará su entrada y recibirá el foco igual.
      seguridad = setTimeout(() => {
        if (location.pathname !== antes) return;
        for (const a of document.getAnimations()) a.cancel();
        pasando = false;
      }, 3000);
    };

    const bloqueado = () => matchMedia(TIRA).matches || document.querySelector(MODAL) !== null;
    const alRodar = (e: WheelEvent) => {
      if (bloqueado() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const d = rueda.evento(normalizarDelta(e.deltaY, e.deltaMode, innerHeight), e.timeStamp);
      if (d) void pasar(d);
    };
    const alTeclear = (e: KeyboardEvent) => {
      if (bloqueado() || e.defaultPrevented) return;
      const objetivo = e.target instanceof Element ? e.target : null;
      const d = sentidoDeTecla({ key: e.key, altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey, repeat: e.repeat, interactivo: objetivo?.closest(INTERACTIVO) != null });
      if (!d) return;
      e.preventDefault();
      void pasar(d);
    };
    // en la tira, tocar «Next page» es el pase: se intercepta el Link (antes de que navegue) y se hace la coreografía
    const alTocarSiguiente = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || document.querySelector(MODAL)) return;
      if (!(e.target instanceof Element) || !e.target.closest(".vineta-siguiente")) return;
      e.preventDefault();
      void pasar("siguiente");
    };
    // en /work, tocar un proyecto lo abre: se mide su viñeta, las demás se apagan y la página del proyecto crecerá desde ahí
    const alAbrirProyecto = (e: MouseEvent) => {
      if (ruta !== "/work" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || document.querySelector(MODAL)) return;
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[data-vineta][href*="/work/"]') : null;
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      e.preventDefault(); // también si ya se está pasando: el Link no debe navegar por su cuenta encima del pase
      if (pasando) return;
      pasando = true;
      const r = a.getBoundingClientRect();
      abriendo = { top: r.top, left: r.left, right: r.right, bottom: r.bottom };
      if (!matchMedia(REDUCIDO).matches) {
        for (const v of vinetasEnOrden(document.querySelector("[data-pagina]"))) if (v !== a) v.animate([{ opacity: 1 }, { opacity: 0.3 }], { duration: 160, fill: "forwards" });
      }
      const antes = location.pathname;
      router.push(href);
      seguridad = setTimeout(() => { // como en `pasar`: si la red tarda, la página vieja vuelve a verse
        if (location.pathname !== antes) return;
        for (const an of document.getAnimations()) an.cancel();
        abriendo = null; // si la navegación llega tarde, entra con el pase normal, no desde un rectángulo viejo
        pasando = false;
      }, 3000);
    };
    addEventListener("click", alAbrirProyecto, true);
    addEventListener("wheel", alRodar, { passive: true });
    addEventListener("keydown", alTeclear);
    addEventListener("click", alTocarSiguiente, true);
    // una sola escritura, al montar: la señal de que la página ya pasa (antes de hidratar, la rueda no hace nada)
    document.querySelector("[data-pagina]")?.setAttribute("data-pasador", "listo");
    return () => { vivo = false; clearTimeout(seguridad); removeEventListener("wheel", alRodar); removeEventListener("keydown", alTeclear); removeEventListener("click", alTocarSiguiente, true); removeEventListener("click", alAbrirProyecto, true); };
  }, [ruta, idioma, router]);

  return null;
}
