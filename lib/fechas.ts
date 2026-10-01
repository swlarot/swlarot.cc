import type { Idioma } from "./idioma";

/* Las fechas de los proyectos vienen en inglés desde packages/contenido («Apr 2026», «2026 · in production»). */
const MESES: Record<string, string> = { Jan: "ene.", Feb: "feb.", Mar: "mar.", Apr: "abr.", May: "may.", Jun: "jun.", Jul: "jul.", Aug: "ago.", Sep: "sept.", Oct: "oct.", Nov: "nov.", Dec: "dic." };
const ESTADOS: Record<string, string> = { "in production": "en producción", "in progress": "en curso" };

export function cuandoEn(idioma: Idioma, cuando: string): string {
  if (idioma === "en") return cuando;
  return cuando
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => MESES[m])
    .replace(/in production|in progress/g, (m) => ESTADOS[m]);
}
