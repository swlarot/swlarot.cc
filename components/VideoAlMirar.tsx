"use client";
import { useEffect, useRef, useState } from "react";
import { absoluto } from "@vorluno/contenido/medios";
import { crearReproductor } from "@/lib/reproductor";

/** Uno a la vez en toda la pestaña (plan 2, Review Focus 1: memoria en el teléfono). */
const REPRODUCTOR = crearReproductor();

type Props = {
  poster: { w1440: string; w720: string };
  mp4: string;
  textos: { reproducir: string; pausar: string };
  /** el ancho que ocupa en escritorio (para elegir el póster): 42vw en un proyecto, ~24vw en Lab */
  sizes?: string;
  /** qué se ve (el proyecto o la pieza): completa el nombre del botón, que en Lab se repite seis veces */
  nombre: string;
};

/**
 * La captura que se mueve (spec §4 + plan 2): en reposo, el póster en dos tintas y CERO red para el vídeo (sin `src`). Al
 * mirarla —cursor, foco dentro de su viñeta o, en táctil, su viñeta a la vista— el vídeo carga y suena en color; al irse, se
 * pausa. Con movimiento reducido no arranca solo: solo con el botón, que siempre está (control para teclado y lectores).
 */
export function VideoAlMirar({ poster, mp4, textos, nombre, sizes = "(max-width: 899px) 92vw, 42vw" }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [sonando, setSonando] = useState(false);

  useEffect(() => {
    const v = video.current, vineta = caja.current?.closest<HTMLElement>("[data-vineta]");
    if (!v || !vineta) return;
    const alSonar = () => setSonando(true), alParar = () => setSonando(false);
    v.addEventListener("playing", alSonar);
    v.addEventListener("pause", alParar);
    const limpiar = [() => { v.removeEventListener("playing", alSonar); v.removeEventListener("pause", alParar); REPRODUCTOR.pausar(v); }];
    let sono = false;
    const alSonarUnaVez = () => { sono = true; };
    v.addEventListener("playing", alSonarUnaVez);
    limpiar.push(() => v.removeEventListener("playing", alSonarUnaVez));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const mirar = () => void REPRODUCTOR.reproducir(v);
      // al irse: pausa; y si nunca llegó a sonar (se pasó de largo), se suelta la fuente para cortar la descarga
      const dejar = () => { REPRODUCTOR.pausar(v); if (!sono && v.getAttribute("src")) { v.removeAttribute("src"); v.load(); } };
      if (matchMedia("(hover: none)").matches) {
        // en táctil espera 250 ms a la vista antes de cargar: un deslizamiento rápido por Lab no descarga los seis vídeos
        let espera: ReturnType<typeof setTimeout> | undefined;
        const io = new IntersectionObserver(([e]) => {
          clearTimeout(espera);
          if (e.intersectionRatio >= 0.6) espera = setTimeout(mirar, 250); else dejar();
        }, { threshold: [0, 0.6] });
        io.observe(vineta);
        limpiar.push(() => { clearTimeout(espera); io.disconnect(); });
      } else {
        vineta.addEventListener("pointerenter", mirar);
        vineta.addEventListener("pointerleave", dejar);
        limpiar.push(() => { vineta.removeEventListener("pointerenter", mirar); vineta.removeEventListener("pointerleave", dejar); });
      }
      const alEnfocar = () => mirar();
      const alDesenfocar = (e: FocusEvent) => { if (!vineta.contains(e.relatedTarget as Node | null)) dejar(); };
      vineta.addEventListener("focusin", alEnfocar);
      vineta.addEventListener("focusout", alDesenfocar);
      limpiar.push(() => { vineta.removeEventListener("focusin", alEnfocar); vineta.removeEventListener("focusout", alDesenfocar); });
    }
    return () => { for (const f of limpiar) f(); };
  }, []);

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (sonando) REPRODUCTOR.pausar(v);
    else void REPRODUCTOR.reproducir(v);
  };

  const src = absoluto(poster.w720);
  const srcSet = `${src} 720w, ${absoluto(poster.w1440)} 1440w`;
  return (
    <>
      <div className="captura" data-captura="" data-reproduciendo={sonando || undefined} ref={caja}>
        <img className="captura-tinta" src={src} srcSet={srcSet} sizes={sizes} alt="" loading="lazy" decoding="async" />
        <img className="captura-color" src={src} srcSet={srcSet} sizes={sizes} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <video className="captura-video" ref={video} data-fuente={absoluto(mp4)} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      </div>
      <p className="leyenda" data-pos="abajo-izq">
        <button type="button" className="leyenda-boton" aria-label={`${sonando ? textos.pausar : textos.reproducir}: ${nombre}`} onClick={alternar}>
          <span aria-hidden="true">{sonando ? "❚❚" : "▶"}</span> {sonando ? textos.pausar : textos.reproducir}
        </button>
      </p>
    </>
  );
}
