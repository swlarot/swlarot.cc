"use client";
import { useEffect, useLayoutEffect } from "react";
import { useRouter } from "next/navigation";
import { crearRueda, normalizarDelta, type Direccion } from "@/lib/rueda";
import { sentidoDeTecla } from "@/lib/teclas";
import { siguiente, anterior } from "@/lib/libro";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { salir, entrar } from "./libro/coreografia-dom";
import { alPasarPagina } from "./sonido/estado";

/*
  EL PASADOR DE PÁGINAS (spec §6). Rueda o teclas → salida (las viñetas se van en orden de lectura) → router.push → la
  página nueva monta su Pasador, ve `llegada` y hace la entrada antes del primer pintado. Primera carga: sin animación (el
  HTML del servidor se ve tal cual: nada puede quedar escondido). En la tira (teléfono, pantallas bajas) no toma la rueda ni
  las teclas. Con un diálogo modal abierto (la entrada) tampoco. En reposo: solo listeners, cero escrituras al DOM.
*/
const rueda = crearRueda(); // a nivel de módulo: el bloqueo por inercia sobrevive al cambio de página
let llegada: Direccion | null = null;
const TIRA = "(max-width: 899px), (max-height: 599px), (hover: none) and (pointer: coarse)"; // la misma condición que el CSS
const MODAL = '[aria-modal="true"]';
const INTERACTIVO = "input, textarea, select, button, [contenteditable]";

export function Pasador({ ruta, idioma }: { ruta: string; idioma: Idioma }) {
  const router = useRouter();

  useLayoutEffect(() => {
    if (!llegada) return;
    llegada = null;
    const pagina = document.querySelector("[data-pagina]");
    entrar(pagina);
    pagina?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const sig = siguiente(ruta), ant = anterior(ruta);
    if (sig) router.prefetch(rutaEn(idioma, sig.ruta));
    if (ant) router.prefetch(rutaEn(idioma, ant.ruta));
    let pasando = false;

    const pasar = async (d: Direccion) => {
      const destino = d === "siguiente" ? sig : ant;
      if (!destino || pasando) return;
      pasando = true;
      alPasarPagina();
      const antes = location.pathname;
      await salir(document.querySelector("[data-pagina]"));
      llegada = d;
      router.push(rutaEn(idioma, destino.ruta));
      // red de seguridad: si la navegación tarda más de 3 s (red lenta), la página vieja vuelve a verse en vez de quedarse
      // en blanco. `llegada` se conserva: cuando la nueva por fin llegue, hará su entrada y recibirá el foco igual.
      setTimeout(() => {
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
      const d = sentidoDeTecla({ key: e.key, altKey: e.altKey, ctrlKey: e.ctrlKey, metaKey: e.metaKey, shiftKey: e.shiftKey, interactivo: objetivo?.closest(INTERACTIVO) != null });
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
    addEventListener("wheel", alRodar, { passive: true });
    addEventListener("keydown", alTeclear);
    addEventListener("click", alTocarSiguiente, true);
    // una sola escritura, al montar: la señal de que la página ya pasa (antes de hidratar, la rueda no hace nada)
    document.querySelector("[data-pagina]")?.setAttribute("data-pasador", "listo");
    return () => { removeEventListener("wheel", alRodar); removeEventListener("keydown", alTeclear); removeEventListener("click", alTocarSiguiente, true); };
  }, [ruta, idioma, router]);

  return null;
}
