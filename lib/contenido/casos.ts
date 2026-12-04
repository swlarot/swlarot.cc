export type CasoTipo = "web" | "app";
export type CasoVideo = { mp4: string; webm: string; poster: string; /** póster en webp a 1440 y 720 px (scripts/posters.ts) — el jpg queda de reserva */ posterSet: { w1440: string; w720: string } };
export type Caso = {
  id: string;
  slug: string;
  title: string;
  url: string;
  kind: CasoTipo;
  video: CasoVideo;
  /** el póster grabado (= `video.poster`); desde la Task 24 la lámina «imagen» del abanico es el `<video>` real y `src` queda como imagen fija de reserva. */
  src: string;
  /** «qué hicimos» — sentinel de pendiente, el mismo que ya lee `PiezaQueSeAbre` (`activo.year === "—"`). */
  year: string;
  linea: string;
  /** el CASO es real (título, URL y video existen); sólo `year`/`linea` siguen pendientes — ver el sentinel arriba. */
  placeholder: false;
};

/*
  SIETE CASOS REALES (Task 23; spec secciones decisión 21) — los cinco primeros son webs propias de Vorluno
  grabadas en vivo con el motor de vídeo de mvoom (V1, `C:\mvoom\scripts\grabar-casos-devcraft.ts`, 1440×900,
  30 fps, 9,5 s, cámara "amortiguada" — el recorrido por defecto); los dos últimos son las interfaces que ya
  se habían grabado para «We build» (Task 19/20): `public/video/mvoom.*` (mvoom.cc) y `public/video/niiko.*`
  (el workspace de niiko.org).

  Nada inventado (constraint global): título y URL de cada caso son reales y verificables; lo que Jose no ha
  dado todavía es «qué hicimos» y el año — esos dos campos se quedan en el sentinel `"—"` que `PiezaQueSeAbre`
  YA sabe leer (`activo.year === "—"` → no se imprime el año), así que `placeholder` pasa a `false` para el
  caso entero (ya no es un marcador: es un caso real con video real) y sólo `year`/`linea` documentan que
  faltan por rellenar. `tag` (el campo del marcador anterior) se retira: no tenía equivalente real.

  `mvoom.com` no resuelve en público (NXDOMAIN, constatado 15/09 — ver el reporte de la Task 23): su video se
  grabó del build local (`localhost:3100`, el mismo código de `apps/site`); la URL que se muestra aquí es la
  real de producto (`mvoom.com`), pendiente de que el sitio se despliegue.
*/
const rutaCaso = (slug: string): CasoVideo => ({ mp4: `/video/casos/${slug}.mp4`, webm: `/video/casos/${slug}.webm`, poster: `/video/casos/${slug}.jpg`, posterSet: { w1440: `/video/casos/${slug}-1440.webp`, w720: `/video/casos/${slug}-720.webp` } });

export const CASOS: Caso[] = [
  { id: "caso-01", slug: "niiko", title: "Niiko", url: "https://niiko.org", kind: "web", video: rutaCaso("niiko"), src: rutaCaso("niiko").poster, year: "—", linea: "—", placeholder: false },
  { id: "caso-02", slug: "mvoom", title: "mvoom", url: "https://mvoom.com", kind: "web", video: rutaCaso("mvoom"), src: rutaCaso("mvoom").poster, year: "—", linea: "—", placeholder: false },
  { id: "caso-03", slug: "vorluno", title: "vorluno.dev", url: "https://vorluno.dev", kind: "web", video: rutaCaso("vorluno"), src: rutaCaso("vorluno").poster, year: "—", linea: "—", placeholder: false },
  { id: "caso-04", slug: "abogados", title: "abogados.pa", url: "https://abogados.pa", kind: "web", video: rutaCaso("abogados"), src: rutaCaso("abogados").poster, year: "—", linea: "—", placeholder: false },
  { id: "caso-05", slug: "gruposoluciones", title: "Grupo Soluciones PA", url: "https://gruposolucionespa.com", kind: "web", video: rutaCaso("gruposoluciones"), src: rutaCaso("gruposoluciones").poster, year: "—", linea: "—", placeholder: false },
  {
    id: "caso-06", slug: "mvoom-app", title: "mvoom · console", url: "https://mvoom.cc", kind: "app",
    video: { mp4: "/video/mvoom.mp4", webm: "/video/mvoom.webm", poster: "/video/mvoom.jpg", posterSet: { w1440: "/video/mvoom-1440.webp", w720: "/video/mvoom-720.webp" } }, src: "/video/mvoom.jpg",
    year: "—", linea: "—", placeholder: false,
  },
  {
    id: "caso-07", slug: "niiko-app", title: "Niiko · workspace", url: "https://niiko.org", kind: "app",
    video: { mp4: "/video/niiko.mp4", webm: "/video/niiko.webm", poster: "/video/niiko.jpg", posterSet: { w1440: "/video/niiko-1440.webp", w720: "/video/niiko-720.webp" } }, src: "/video/niiko.jpg",
    year: "—", linea: "—", placeholder: false,
  },
];
