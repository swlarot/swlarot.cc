"use client";
import { useEffect } from "react";

/** En pantallas sin hover, la captura recupera su color cuando su viñeta está a la vista (≥ 60 %). Sin escrituras en reposo. */
export function ActivarAlVer() {
  useEffect(() => {
    if (!matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) (e.target as HTMLElement).toggleAttribute("data-activa", e.intersectionRatio >= 0.6);
    }, { threshold: [0, 0.6] });
    for (const c of document.querySelectorAll("[data-captura]")) { const v = c.closest("[data-vineta]"); if (v) io.observe(v); }
    return () => io.disconnect();
  }, []);
  return null;
}
