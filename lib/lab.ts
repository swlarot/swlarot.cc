import type { Idioma } from "./idioma";

/*
  LAB (spec §3, plan 2 Task 9): lo que construí para vorluno.dev y salió a producción, con su vídeo (grabado con el motor de mvoom,
  servido desde vorluno.dev), y lo que retiré, con la fecha y el porqué. Los porqués son de Jose, tal cual en español (de cada
  ORIGEN.md de C:\componentes, el archivo de piezas retiradas) y traducidos al inglés; donde el archivo lo cuenta en tercera
  persona, se dice en primera sin comillas. Ninguna pieza retirada lleva imagen: el archivo no guarda capturas (solo fotos del
  equipo, que no van aquí).
*/
type Texto = Record<Idioma, string>;
export type Publicado = { id: string; titulo: Texto; donde: string; href: string; video: { mp4: string; posterSet: { w1440: string; w720: string } }; fuente: string };
export type Retirado = { id: string; fecha: string; nombre: Texto; porque: Texto; fuente: string };

const pagina = (nombre: string) => ({ mp4: `/video/paginas/${nombre}.mp4`, posterSet: { w1440: `/video/paginas/${nombre}-1440.webp`, w720: `/video/paginas/${nombre}-720.webp` } });

export const PUBLICADOS: readonly Publicado[] = [
  { id: "pila-tunel", titulo: { en: "The stack and the tunnel", es: "La pila y el túnel" }, donde: "vorluno.dev", href: "https://vorluno.dev/",
    video: { mp4: "/video/casos/devcraft.mp4", posterSet: { w1440: "/video/casos/devcraft-1440.webp", w720: "/video/casos/devcraft-720.webp" } },
    fuente: "SPEC-HERO-VORLUNO-2026-09-12.md · SPEC-SECCION-2-TUNEL-2026-09-19.md" },
  { id: "salas", titulo: { en: "One camera, five rooms", es: "Una cámara, cinco salas" }, donde: "vorluno.dev", href: "https://vorluno.dev/",
    video: { mp4: "/video/salas/engineering.mp4", posterSet: { w1440: "/video/salas/engineering.webp", w720: "/video/salas/engineering.webp" } },
    fuente: "SPEC-SECCION-3-SALAS-2026-09-19.md" },
  { id: "corredor", titulo: { en: "The work corridor", es: "El corredor del trabajo" }, donde: "vorluno.dev/work", href: "https://vorluno.dev/work", video: pagina("work"),
    fuente: "SPEC-PAGINAS-WORK-STUDIO-CONTACT-2026-09-19.md §2" },
  { id: "menu", titulo: { en: "The menu", es: "El menú" }, donde: "vorluno.dev", href: "https://vorluno.dev/", video: pagina("menu"),
    fuente: "video de páginas, 22/09/2026" },
  { id: "embudo", titulo: { en: "Nine questions, one email", es: "Nueve preguntas, un correo" }, donde: "vorluno.dev/new-project", href: "https://vorluno.dev/new-project", video: pagina("formulario"),
    fuente: "insight nine-questions-one-email" },
  { id: "obra", titulo: { en: "Studio, as a work", es: "Studio, como obra" }, donde: "vorluno.dev/studio", href: "https://vorluno.dev/studio", video: pagina("studio"),
    fuente: "SPEC-STUDIO-OBRA-2026-09-20.md" },
];

export const RETIRADOS: readonly Retirado[] = [
  { id: "campo", fecha: "2026-09-14", fuente: "C:\\componentes\\campo-pannable\\ORIGEN.md",
    nombre: { en: "A field you could pan across, in the first hero", es: "Un campo que se recorría arrastrando, en el primer hero" },
    porque: { en: "“It repeated what the stack already shows.”", es: "«Repetía lo que la pila ya muestra.»" } },
  { id: "mini-piezas", fecha: "2026-09-14", fuente: "C:\\componentes\\mini-piezas\\ORIGEN.md",
    nombre: { en: "Two mini-pieces, “frame” in Canvas 2D and “field” in WebGL", es: "Dos mini-piezas, «marco» en Canvas 2D y «campo» en WebGL" },
    porque: { en: "I didn't like either of them.", es: "No me gustó ninguna de las dos." } },
  { id: "bloques", fecha: "2026-09-15", fuente: "C:\\componentes\\bloques-3d\\ORIGEN.md",
    nombre: { en: "3D blocks falling with physics, one per case", es: "Bloques 3D cayendo con física, uno por caso" },
    porque: { en: "“Forget the blocks.”", es: "«Olvida lo de los bloques.»" } },
  { id: "bifurcacion", fecha: "2026-09-19", fuente: "C:\\componentes\\bifurcacion\\ORIGEN.md",
    nombre: { en: "The fork: section two, to show the projects", es: "La bifurcación: la sección dos, para mostrar proyectos" },
    porque: { en: "“Honestly, it was the worst mistake.” The tunnel took its place.", es: "«Honestamente fue el peor error.» Su lugar lo tomó el túnel." } },
  { id: "trama-color", fecha: "2026-09-21", fuente: "C:\\componentes\\studio-trama-color\\ORIGEN.md",
    nombre: { en: "Team photos as dots that lit up in color", es: "Las fotos del equipo en puntos que se encendían a color" },
    porque: { en: "Phones stopped responding: thousands of arcs re-baked on every resize. It's pre-rendered now.", es: "El teléfono dejaba de responder: miles de arcos se rehorneaban en cada resize. Hoy va pre-renderizada." } },
];
