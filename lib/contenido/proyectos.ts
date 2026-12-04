import { CASOS, type Caso } from "./casos";

/*
  LOS PROYECTOS DE `/work` (spec `SPEC-PAGINAS-WORK-STUDIO-CONTACT-2026-09-19.md` §2–§4): la ruta del primero al último,
  con fechas tomadas del `git log` de cada repo (19/09/2026) y el copy en inglés derivado de las palabras de Jose
  (17:12): «el abogado necesitaba más presencia digital y anunciar su web», «los de Grupo Soluciones necesitaban una web
  moderna sin un presupuesto exagerado», «lo demás normal: son las webs nuestras y de nuestros softwares». Pagly no entra.

  Nada inventado (constraint global): cada cifra de «measured» lleva su fuente; donde no hay dato se declara con «—».
  Las identidades (tipografía/colores) son las MEDIDAS el 15/09 en cada sitio (archivo `componentes/bifurcacion/lib/
  identidad-casos.ts`), con las caras que este sitio ya sirve (app/fonts.ts); las sustituciones quedan en `nota`.
*/
/* Desde el 29/09/2026 este archivo vive en packages/contenido: una sola fuente para vorluno.dev y swlarot.cc. Solo DATOS;
   lo visual de cada sitio (familias CSS, tinta legible) se queda en su app. */

export type Fuente = "archivo" | "cabinet" | "plex" | "plex-mono";
export type Identidad = { fuenteTitulo: Fuente; pesoTitulo: 400 | 500 | 700; fondo: string; tinta: string; acento: string; nota?: string };
export type Medida = { etiqueta: string; valor: string; fuente: string };
export type Video = { mp4: string; webm: string; poster: string; posterSet: { w1440: string; w720: string } };

export type Proyecto = {
  /** posición en la ruta, 1..6 */
  n: number;
  slug: string;
  titulo: string;
  /** sin `url` cuando el sitio ya no está en línea con esa forma (el 04): se declara por el `tipo`, no se inventa un enlace */
  url?: string;
  /** etiqueta del enlace cuando `url` es un archivo (p. ej. «vorluno.dev · archived») */
  urlEtiqueta?: string;
  /** «our previous site» (20/09/2026): el vorluno.dev ASCII, reemplazado por este sitio, que pasa a vivir en vorluno.dev */
  tipo: "client website" | "product" | "our website" | "our previous site";
  /** lo que se muestra: mes/año o estado */
  cuando: string;
  /** evidencia de la fecha (para el reporte, no para pantalla) */
  evidenciaFecha: string;
  identidad: Identidad;
  /** el video largo (sitio) y, si lo hay, la interfaz por dentro */
  video: Video;
  interfaz?: Video;
  problema: string;
  construido: string;
  medido: readonly Medida[];
  /** la ficha `/work/<slug>`: párrafos extendidos */
  ficha: { problema: readonly string[]; construido: readonly string[]; medido: readonly string[] };
};

const casoPorSlug = (slug: string): Caso => { const c = CASOS.find((x) => x.slug === slug); if (!c) throw new Error(`lib/proyectos: caso «${slug}» no existe`); return c; };
const v = (slug: string): Video => casoPorSlug(slug).video;

/** Lighthouse móvil de cada sitio vivo, corrido el 19/09/2026 (`docs/evidencia/casos/<slug>.json`). */
const LH = (perf: number, a11y: number, lcp: string, cls: string): Medida[] => [
  { etiqueta: "Lighthouse performance (mobile)", valor: String(perf), fuente: "Lighthouse 19/09/2026, docs/evidencia/casos" },
  { etiqueta: "Accessibility", valor: String(a11y), fuente: "Lighthouse 19/09/2026" },
  { etiqueta: "LCP", valor: lcp, fuente: "Lighthouse 19/09/2026" },
  { etiqueta: "CLS", valor: cls, fuente: "Lighthouse 19/09/2026" },
];

export const PROYECTOS: readonly Proyecto[] = [
  {
    n: 1, slug: "abogados", titulo: "abogados.pa", url: "https://abogados.pa", tipo: "client website", cuando: "Apr 2026",
    evidenciaFecha: "C:\\clients\\dutary-abogados-pa · git 31/03 → 26/04/2026",
    identidad: { fuenteTitulo: "plex", pesoTitulo: 400, fondo: "#c9d2e7", tinta: "#181520", acento: "#181520", nota: "Playfair Display 400 → IBM Plex Sans 400 (no se sirve ninguna serif)" },
    video: v("abogados"),
    problema: "A law firm that needed a stronger digital presence — and a website worth announcing.",
    construido: "Editorial art direction with serif headlines and long-read rhythm. Next 15, React 19, GSAP and Lenis for the motion, Tailwind; deployed on the firm's own domain.",
    medido: LH(67, 95, "2.8 s", "0"),
    ficha: {
      problema: ["Dutary & Asociados, a law firm in Panamá, needed a stronger digital presence: a website that could be announced, that reads like the firm speaks, and that a client can trust before the first call."],
      construido: ["An editorial site: serif headlines, generous measure, a rhythm meant for reading. Practice areas, the people, and a clear way to reach the firm.", "Built with Next 15 and React 19, GSAP and Lenis for the motion, Tailwind for the system; deployed on abogados.pa."],
      medido: ["Lighthouse (mobile, 19/09/2026): performance 67, accessibility 95, best practices 100, SEO 100; LCP 2.8 s, CLS 0."],
    },
  },
  {
    n: 2, slug: "gruposoluciones", titulo: "gruposolucionespa.com", url: "https://gruposolucionespa.com", tipo: "client website", cuando: "Jul 2026",
    evidenciaFecha: "C:\\clients\\GRUPO SOLUCIONES ECONOMICAS\\WEB · git 10/06 → 07/07/2026",
    identidad: { fuenteTitulo: "cabinet", pesoTitulo: 700, fondo: "#142a52", tinta: "#eaf3f9", acento: "#2da8d6", nota: "Space Grotesk 700 → Cabinet Grotesk 700; DM Sans → IBM Plex Sans" },
    video: v("gruposoluciones"),
    problema: "A modern website without an oversized budget.",
    construido: "A clear, fast marketing site for a loan-comparison service in Panamá: how it works, who it is for, a map of coverage. Next 16, React 19, Tailwind 4.",
    medido: LH(74, 96, "4.4 s", "0"),
    ficha: {
      problema: ["Grupo Soluciones Económicas compares banks, finance companies and cooperatives for people looking for a loan in Panamá. They needed a modern website — and a budget that stayed reasonable."],
      construido: ["A marketing site built to explain: the four steps of getting a loan, the profiles it serves, the provinces it covers, and a direct line over WhatsApp.", "Built with Next 16, React 19 and Tailwind 4; handed off with documentation for the client's team."],
      medido: ["Lighthouse (mobile, 19/09/2026): performance 74, accessibility 96, best practices 92, SEO 100; LCP 4.4 s, CLS 0."],
    },
  },
  {
    n: 3, slug: "niiko", titulo: "Niiko", url: "https://niiko.org", tipo: "product", cuando: "2026 · in production",
    evidenciaFecha: "C:\\niiko · git desde 19/06/2026; RLS de producción 22/08/2026",
    identidad: { fuenteTitulo: "cabinet", pesoTitulo: 700, fondo: "#070709", tinta: "#ecece6", acento: "#ecece6" },
    video: v("niiko"), interfaz: v("niiko-app"),
    problema: "Our own operating system for a studio: clients, billing, work — one ledger.",
    construido: "A modular micro-kernel with hard module boundaries, declarative grants and an event catalog verified by CI. 158 RLS policies, 210 ACL rules, ~1,800 tests, ~350 ADRs. SDKs in TypeScript and Python, a CLI and an n8n node, all published.",
    medido: [
      { etiqueta: "RLS policies in production", valor: "158", fuente: "repo niiko, 22/08/2026" },
      { etiqueta: "ACL rules", valor: "210", fuente: "repo niiko" },
      { etiqueta: "Tests", valor: "~1,800", fuente: "docs/BITACORA.md (niiko)" },
      { etiqueta: "ADRs", valor: "~350", fuente: "repo niiko" },
    ],
    ficha: {
      problema: ["Niiko is the platform Vorluno runs on: the same CRM, the same inbox, the same AI agent qualifying our own leads. Software without a soul was the enemy; a studio's operating system was the answer."],
      construido: ["Modules with hard boundaries, wired by declarative grants and an event catalog that continuous integration verifies. Row-level isolation between clients in the database. Double-entry ledgers whose balance the database itself enforces: nothing is edited or deleted — a correction is always a new entry. Per-person encryption with a right to be forgotten that not even a restored backup can undo. Idempotent, two-phase billing.", "Public surface: SDKs in TypeScript and Python, a CLI, an n8n node and an MCP server — so your own agents operate under the same rules."],
      medido: ["158 RLS policies and 210 ACL rules in production; ~1,800 tests; ~350 architecture decision records."],
    },
  },
  {
    // 20/09/2026 (Jose): este sitio pasa a vivir en vorluno.dev; el ASCII queda en la ruta como «the previous vorluno.dev», sin enlace
    // vivo (Wayback no respondió el 20/09 — 429; si hay snapshot, `url` = snapshot con `urlEtiqueta: "vorluno.dev · archived"`)
    n: 4, slug: "vorluno", titulo: "vorluno.dev", tipo: "our previous site", cuando: "Sep 2026",
    evidenciaFecha: "C:\\vorluno.dev · git 31/03 → 04/09/2026",
    identidad: { fuenteTitulo: "plex-mono", pesoTitulo: 500, fondo: "#ece7da", tinta: "#1a1813", acento: "#1a1813", nota: "JetBrains Mono 700/400 → IBM Plex Mono 500/400" },
    video: v("vorluno"),
    problema: "The software company's own site, in ASCII monochrome.",
    construido: "One record, every module: the site that presents Niiko and the studio that builds it. Next 16, React 19, Tailwind 4; ASCII fields as living backgrounds.",
    medido: LH(68, 96, "3.7 s", "0"),
    ficha: {
      problema: ["The previous vorluno.dev — the software side of Vorluno, the company that builds Niiko — replaced by the site you are reading. It had to say what Niiko is, show it working, and hold the ASCII monochrome identity without turning into a template."],
      construido: ["Six things we do, the product in depth, the changelog as proof, and ASCII fields that react as you read. Built with Next 16, React 19 and Tailwind 4; English first."],
      medido: ["Lighthouse (mobile, 19/09/2026): performance 68, accessibility 96, best practices 92, SEO 100; LCP 3.7 s, CLS 0."],
    },
  },
  {
    n: 5, slug: "mvoom", titulo: "mvoom", url: "https://mvoom.com", tipo: "product", cuando: "Sep 2026",
    evidenciaFecha: "C:\\mvoom · git desde 07/09/2026 (mvoom.com aún no resuelve: video grabado del build local)",
    identidad: { fuenteTitulo: "archivo", pesoTitulo: 400, fondo: "#fbfaf3", tinta: "#1c1c1c", acento: "#a4ffcb" },
    video: v("mvoom"), interfaz: v("mvoom-app"),
    problema: "Motion, taken apart and handed to your AI as numbers.",
    construido: "A browser-side engine that interrogates a page's animation engine and returns the exact mechanism — trigger, duration, easing, stagger — as measured data with its confidence and residual. A typed contract, a price computed from metrics, and a render engine that recorded every video on this site.",
    medido: [
      { etiqueta: "End-to-end probes", valor: "50", fuente: "package.json de mvoom" },
      { etiqueta: "Median quote", valor: "$58.46", fuente: "sondas de precio, 09/2026" },
      { etiqueta: "Cost per analysis", valor: "$0.035", fuente: "sondas de coste, 09/2026" },
    ],
    ficha: {
      problema: ["Your model sees flat pixels. It can't tell 1000 ms from 400, or a viewport trigger from a scroll scrub. mvoom opens the page, interrogates the animation engine, and gives you the exact mechanism — measured, never inferred."],
      construido: ["Five passes over a live page produce a typed spec (vui-spec): every motion with its source (waapi, sampled, inferred, declared) and residual, validated strictly — a missing field is never filled with a default. A pricing model computes the quote from metrics. A render engine, driven by a virtual clock, records any page frame by frame: it recorded the seven videos you can play on this site."],
      medido: ["50 end-to-end probes run before every release; median quote $58.46; $0.035 of model cost per analysis (September 2026)."],
    },
  },
  {
    n: 6, slug: "devcraft", titulo: "vorluno DevCraft Agency", url: "https://vorluno.dev", tipo: "our website", cuando: "Sep 2026 · in progress", // dominio: vorluno.dev (Jose 20/09)
    evidenciaFecha: "C:\\devcraft-agency · git desde 12/09/2026",
    identidad: { fuenteTitulo: "archivo", pesoTitulo: 700, fondo: "#f4f4f2", tinta: "#151515", acento: "#EC4899" }, // paleta del 20/09 (antes el verde mvoom)
    // grabado con el motor de mvoom sobre el build local (19/09), como los demás — no está en `CASOS` (la pila) hasta que Jose decida los huecos 08/09
    video: { mp4: "/video/casos/devcraft.mp4", webm: "/video/casos/devcraft.webm", poster: "/video/casos/devcraft.jpg", posterSet: { w1440: "/video/casos/devcraft-1440.webp", w720: "/video/casos/devcraft-720.webp" } },
    problema: "The agency's own site: cinematic, and measured to the frame.",
    construido: "A cinematic opening and a stack that is the scroll; a WebGL tunnel with letters made of water; a lateral camera through five rooms. Every motion has its duration, curve and frame rate in the spec.",
    medido: [
      { etiqueta: "Frame rate (stack, tunnel, rooms)", valor: "60 fps", fuente: "docs/MEDICION-HERO.md, MEDICION-SECCIONES.md" },
      { etiqueta: "Cursor latency", valor: "350 ms", fuente: "docs/MEDICION-HERO.md" },
      { etiqueta: "CLS", valor: "0", fuente: "Lighthouse 19/09/2026" },
      { etiqueta: "Lighthouse performance (mobile)", valor: "78", fuente: "Lighthouse 19/09/2026 (LCP 4.3 s by design)" },
    ],
    ficha: {
      problema: ["The site you are reading. Vorluno's promise is that the impressive part and the rigorous part are the same thing — so the agency's own site had to be both: cinematic, and measured."],
      construido: ["A cinematic opening measured against its reference to the millisecond; a stack of real work where the scroll is the rotation; a tunnel in Z where the statement's letters are rasterized to textures and drawn in WebGL2 with water under the cursor; a lateral camera through five rooms with real parallax. Next 16, React 19, Tailwind 4, no animation library.", "Every piece runs under the same discipline: no writes when idle, reduced-motion states, accessibility checked with axe, and a spec that carries durations, curves and gates."],
      medido: ["60 fps in the stack, the tunnel and the rooms (real GPU); 350 ms cursor latency; CLS 0; Lighthouse performance 78 on mobile with an LCP of 4.3 s that is a design decision — the opening holds the content until the title appears."],
    },
  },
];

export const proyectoPorSlug = (slug: string): Proyecto | undefined => PROYECTOS.find((p) => p.slug === slug);
export const SLUGS = PROYECTOS.map((p) => p.slug);
