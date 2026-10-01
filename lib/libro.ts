import { PROYECTOS } from "@vorluno/contenido/proyectos";

/*
  EL LIBRO (spec §3): las páginas en orden de lectura. Cada una es una ruta interna; su URL pública sale de `rutaEn`. El
  pasador, la nav, el sumario y el sitemap leen de aquí: añadir una página es añadir una línea.
  Los proyectos (/work/<slug>) son subpáginas de Work: llevan su número (p. 02), se leen en orden —el primero vuelve a Work,
  el último sigue con Lab— y no cuentan en el total.
*/
export type Pagina = { id: string; ruta: string };

export const PAGINAS: readonly Pagina[] = [
  { id: "portada", ruta: "/" },
  { id: "work", ruta: "/work" },
  { id: "lab", ruta: "/lab" },
  { id: "writing", ruta: "/writing" },
  { id: "about", ruta: "/about" },
  { id: "contact", ruta: "/contact" },
];

const SUBPAGINAS: readonly Pagina[] = PROYECTOS.map((p) => ({ id: `proyecto-${p.slug}`, ruta: `/work/${p.slug}` }));
const indiceSub = (ruta: string) => SUBPAGINAS.findIndex((p) => p.ruta === ruta);

export const indiceDe = (ruta: string): number => PAGINAS.findIndex((p) => p.ruta === ruta);

/** La página del libro a la que pertenece una ruta: ella misma, o Work para un proyecto; null si no es del libro. */
export function capituloDe(ruta: string): string | null {
  if (indiceDe(ruta) >= 0) return ruta;
  return indiceSub(ruta) >= 0 ? "/work" : null;
}

export const numeroDe = (ruta: string): number => {
  const c = capituloDe(ruta);
  return c ? indiceDe(c) + 1 : 0;
};

export function siguiente(ruta: string): Pagina | null {
  const s = indiceSub(ruta);
  if (s >= 0) return SUBPAGINAS[s + 1] ?? siguiente("/work");
  const i = indiceDe(ruta);
  return i >= 0 && i < PAGINAS.length - 1 ? PAGINAS[i + 1] : null;
}

export function anterior(ruta: string): Pagina | null {
  const s = indiceSub(ruta);
  if (s >= 0) return s > 0 ? SUBPAGINAS[s - 1] : PAGINAS[indiceDe("/work")];
  const i = indiceDe(ruta);
  return i > 0 ? PAGINAS[i - 1] : null;
}

/** Todo lo que se indexa: las seis páginas y los proyectos (el sitemap lee de aquí). */
export const TODAS: readonly Pagina[] = [...PAGINAS, ...SUBPAGINAS];
