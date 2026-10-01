"use client";
import { useSyncExternalStore } from "react";
import { suscribir, leer, leerServidor, elegir, motor } from "./estado";
import { textos } from "@/lib/textos";
import type { Idioma } from "@/lib/idioma";

/**
 * El interruptor ♪ de la nav (spec §7): siempre a la vista, cambia y recuerda. Nombre fijo; el estado va en aria-pressed.
 * Al encenderse suena el bolígrafo (apagado, `tocar` no suena: no hace falta distinguir).
 */
export function InterruptorSonido({ idioma }: { idioma: Idioma }) {
  const p = useSyncExternalStore(suscribir, leer, leerServidor);
  const t = textos(idioma).sonido;
  const encendido = p === "on";
  const alternar = () => { elegir(encendido ? "off" : "on"); motor.tocar("boligrafo"); };
  return (
    <button type="button" className="sonido" aria-pressed={encendido} onClick={alternar}>
      <span aria-hidden="true">♪ </span>{t.etiqueta}<span aria-hidden="true"> {encendido ? t.encendido : t.apagado}</span>
    </button>
  );
}
