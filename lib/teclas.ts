import type { Direccion } from "./rueda";

/** Lo que importa de un keydown para pasar página; `interactivo` = el foco está en un control (input, button…). */
export type Tecla = { key: string; altKey: boolean; ctrlKey: boolean; metaKey: boolean; shiftKey: boolean; interactivo: boolean };

export function sentidoDeTecla(t: Tecla): Direccion | null {
  if (t.altKey || t.ctrlKey || t.metaKey || t.interactivo) return null;
  if (t.key === " ") return t.shiftKey ? "anterior" : "siguiente";
  if (t.shiftKey) return null;
  if (t.key === "ArrowRight" || t.key === "ArrowDown" || t.key === "PageDown") return "siguiente";
  if (t.key === "ArrowLeft" || t.key === "ArrowUp" || t.key === "PageUp") return "anterior";
  return null;
}
