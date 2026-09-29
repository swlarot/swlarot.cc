/*
  EL PROXY, EN PURO (spec §9): qué hacer con cada petición antes de que llegue a las páginas.
  - www.swlarot.cc → 308 a swlarot.cc (una sola URL por página).
  - /es y /es/… → siguen tal cual (el segmento [idioma] = es).
  - /en y /en/… pedidos desde fuera → 308 a la ruta sin prefijo (el inglés vive en la raíz).
  - todo lo demás → se reescribe a /en/… por dentro (la URL del navegador no cambia).
  Los archivos (con punto) y /_next no pasan por aquí (matcher de proxy.ts), pero la función los deja seguir igual.
*/
export type Decision = { tipo: "seguir" } | { tipo: "reescribir"; a: string } | { tipo: "redirigir"; a: string };

const ARCHIVO = /\.[a-z0-9]+$/i;

export function decidir(pathname: string, host: string): Decision {
  if (host.startsWith("www.")) return { tipo: "redirigir", a: `https://${host.slice(4)}${pathname}` };
  if (pathname.startsWith("/_next") || ARCHIVO.test(pathname)) return { tipo: "seguir" };
  if (pathname === "/es" || pathname.startsWith("/es/")) return { tipo: "seguir" };
  if (pathname === "/en" || pathname.startsWith("/en/")) return { tipo: "redirigir", a: pathname.slice(3) || "/" };
  return { tipo: "reescribir", a: pathname === "/" ? "/en" : `/en${pathname}` };
}
