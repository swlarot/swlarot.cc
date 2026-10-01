"use client";
import { useEffect } from "react";
import { motor, leer, alAbrir } from "./estado";
import { crearLimitador } from "@/lib/limitador";

/*
  EL SONIDO DE TODA LA PÁGINA (spec §7), montado una vez en el layout. Sin escribir en el DOM:
  - quien vuelve con el sonido encendido lo recupera en su primer gesto (antes el navegador no deja sonar);
  - el tic del lápiz al entrar en una viñeta (uno cada 120 ms como mucho, solo con puntero fino);
  - el sello al abrir una viñeta-enlace;
  - silencio si la pestaña se oculta.
*/
export function SonidoGlobal() {
  useEffect(() => {
    motor.fijarActivo(leer() === "on");
    const limitar = crearLimitador(120);
    const fino = matchMedia("(pointer: fine)");
    let dentro: Element | null = null;
    const alGesto = () => { if (motor.activo) motor.desbloquear(); };
    const alSobre = (e: PointerEvent) => {
      if (!fino.matches) return;
      const v = e.target instanceof Element ? e.target.closest("[data-vineta]") : null;
      if (v === dentro) return;
      dentro = v;
      if (v && limitar(e.timeStamp)) motor.tocar("lapiz");
    };
    const alClic = (e: MouseEvent) => { if (e.target instanceof Element && e.target.closest("a[data-vineta]:not(.vineta-siguiente)")) alAbrir(); };
    const alVisibilidad = () => (document.hidden ? motor.suspender() : motor.reanudar());
    const GESTOS = ["pointerdown", "pointerup", "touchend", "click", "keydown"] as const; // en móvil activa el que termina el toque
    for (const g of GESTOS) addEventListener(g, alGesto, true);
    addEventListener("pointerover", alSobre);
    addEventListener("click", alClic, true);
    document.addEventListener("visibilitychange", alVisibilidad);
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __swlarotSonido: unknown }).__swlarotSonido = { get activo() { return motor.activo; }, get estado() { return motor.estado; } };
    }
    return () => {
      for (const g of GESTOS) removeEventListener(g, alGesto, true);
      removeEventListener("pointerover", alSobre);
      removeEventListener("click", alClic, true);
      document.removeEventListener("visibilitychange", alVisibilidad);
    };
  }, []);
  return null;
}
