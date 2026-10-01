/*
  EL LIBRO (spec §3): las páginas en orden de lectura. Cada una es una ruta interna; su URL pública sale de `rutaEn`. El
  pasador, la nav y el sitemap leen de aquí: añadir una página es añadir una línea.
*/
export type Pagina = { id: string; ruta: string };

export const PAGINAS: readonly Pagina[] = [
  { id: "portada", ruta: "/" },
  { id: "work", ruta: "/work" },
];

export const indiceDe = (ruta: string): number => PAGINAS.findIndex((p) => p.ruta === ruta);
export const numeroDe = (ruta: string): number => indiceDe(ruta) + 1;
export function siguiente(ruta: string): Pagina | null {
  const i = indiceDe(ruta);
  return i >= 0 && i < PAGINAS.length - 1 ? PAGINAS[i + 1] : null;
}
export function anterior(ruta: string): Pagina | null {
  const i = indiceDe(ruta);
  return i > 0 ? PAGINAS[i - 1] : null;
}
