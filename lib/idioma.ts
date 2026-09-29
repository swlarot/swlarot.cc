/*
  LOS DOS IDIOMAS (spec §9): inglés en la raíz, español bajo /es. `rutaEn` convierte una ruta interna del libro («/work») en
  la URL pública de cada idioma; `rutaInterna` hace lo contrario. Sin detección automática: se cambia con el enlace de la nav.
*/
export const IDIOMAS = ["en", "es"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const BASE = "https://swlarot.cc";

export function esIdioma(x: string): x is Idioma {
  return (IDIOMAS as readonly string[]).includes(x);
}

export function rutaEn(idioma: Idioma, ruta: string): string {
  const resto = ruta === "/" ? "" : ruta;
  if (idioma === "en") return resto || "/";
  return `/es${resto}`;
}

export function rutaInterna(pathname: string): { idioma: Idioma; ruta: string } {
  if (pathname === "/es" || pathname.startsWith("/es/")) return { idioma: "es", ruta: pathname.slice(3) || "/" };
  return { idioma: "en", ruta: pathname || "/" };
}

/** `alternates` de la metadata de Next: canónica en el idioma actual y hreflang en, es y x-default (= inglés). */
export function alternas(idioma: Idioma, ruta: string) {
  return {
    canonical: rutaEn(idioma, ruta),
    languages: { en: rutaEn("en", ruta), es: rutaEn("es", ruta), "x-default": rutaEn("en", ruta) },
  };
}
