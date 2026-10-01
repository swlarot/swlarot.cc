"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import { suscribir, leer, leerServidor, elegir, motor, PRIMERA_RUTA } from "./sonido/estado";
import { entrar } from "./libro/coreografia-dom";
import { Pose } from "./Pose";
import { textos } from "@/lib/textos";
import type { Idioma } from "@/lib/idioma";
import type { Preferencia } from "@/lib/preferencia";

/*
  LA ENTRADA (spec §3 y §7): solo en la primera visita a la portada, encima de la portada que ya está pintada. Dos
  viñetas: «With sound» (audífonos) y «Silent» («shh»). Ese clic es el gesto que el navegador exige para el audio.
  Escape = Silent; foco atrapado entre las dos; la página de detrás, inerte. Al responder, la entrada se va y la portada
  hace su entrada de viñetas.
*/
export function Entrada({ idioma }: { idioma: Idioma }) {
  const prefGuardada = useSyncExternalStore(suscribir, leer, leerServidor);
  const ruta = usePathname();
  // fuera de la primera página de la carga, se trata como ya respondida (no se pregunta a mitad de visita)
  const pref = prefGuardada === null && ruta !== PRIMERA_RUTA ? "off" : prefGuardada;
  const [yendo, setYendo] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const respondida = useRef(false); // una ref, no estado: dos clics en el mismo evento verían el estado viejo

  useEffect(() => {
    if (pref !== null) return;
    caja.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const raiz = document.documentElement, pagina = document.querySelector("[data-pagina]");
    raiz.style.overflow = "hidden";
    pagina?.setAttribute("inert", "");
    return () => { raiz.style.overflow = ""; pagina?.removeAttribute("inert"); };
  }, [pref]);

  if (pref !== null && !yendo) return null;
  const t = textos(idioma).entrada;

  const responder = (p: Preferencia) => {
    if (respondida.current) return; // un doble clic o Escape durante el fundido cuentan una sola vez
    respondida.current = true;
    setYendo(true);
    elegir(p);
    motor.tocar("boligrafo");
    const pagina = document.querySelector("[data-pagina]");
    entrar(pagina); // ya, bajo la capa que se desvanece: si fuera al final, la portada se vería entera, se vaciaría y volvería
    const fin = () => {
      setYendo(false);
      pagina?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    };
    const anim = caja.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" });
    if (anim) anim.finished.then(fin, fin); else fin();
  };

  const alTeclear = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") { e.preventDefault(); responder("off"); return; }
    if (e.key !== "Tab") return;
    const botones = [...(caja.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const i = botones.indexOf(document.activeElement as HTMLButtonElement);
    e.preventDefault();
    botones[(i + (e.shiftKey ? botones.length - 1 : 1)) % botones.length]?.focus();
  };

  return (
    <div ref={caja} className="entrada" role="dialog" aria-modal="true" aria-labelledby="entrada-titulo" onKeyDown={alTeclear}>
      <h2 id="entrada-titulo" className="entrada-titulo">{t.pregunta}</h2>
      <div className="entrada-opciones">
        <button type="button" className="vineta entrada-opcion" onClick={() => responder("on")}>
          <span className="vineta-contenido"><Pose id="audifonos" className="pose-entrada" /><span className="leyenda" data-pos="abajo-izq">{t.con}</span></span>
          <span className="vineta-borde" aria-hidden="true" />
        </button>
        <button type="button" className="vineta entrada-opcion" onClick={() => responder("off")}>
          <span className="vineta-contenido"><Pose id="shh" className="pose-entrada" /><span className="leyenda" data-pos="abajo-izq">{t.sin}</span></span>
          <span className="vineta-borde" aria-hidden="true" />
        </button>
      </div>
      <p className="mono tenue entrada-nota">{t.nota}</p>
    </div>
  );
}
