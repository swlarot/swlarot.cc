import type { Idioma } from "./idioma";

/*
  MI VERSIÓN DE CADA CASO (spec §10, «Work, tu versión»): qué fue mío, qué decidí, lo difícil. BORRADOR redactado el 01/10/2026
  desde las fuentes del cerebro y de cada repo (citadas en cada bloque); Jose lo corrige. De Vorluno se toman los hechos, no
  sus párrafos (los de vorluno.dev siguen en packages/contenido). Nada sin fuente: lo que no consta, no se escribe.
  Límites: `linea` ≤ 110 caracteres; cada bloque ≤ 330 (en) / 370 (es) para caber en una viñeta de tres columnas a 1280×720.
*/
export const BLOQUES = ["mio", "decidi", "dificil"] as const;
export type Bloque = (typeof BLOQUES)[number];
export type CasoAutor = { linea: string; fuente: string } & Record<Bloque, string>;

export const CASOS_AUTOR: Record<string, Record<Idioma, CasoAutor>> = {
  abogados: {
    // fuente: brief C:\vorluno\agency\clients\dutary\brief.md:14,28 · decisions.md:47-52,57-62,71-72 · ADR-001-scroll-normal.md:19-22 ·
    // git C:\clients\dutary-abogados-pa (70 commits, 31/03 → 26/04/2026) · Jose 19/09: «necesitaba más presencia digital y anunciar su web»
    en: {
      linea: "A law firm that needed a stronger digital presence — and a website worth announcing.",
      mio: "All of it. I was the only developer: 70 commits between March 31 and April 26, 2026 — the rebuild, the motion, the SEO and the deploy on the firm's own domain.",
      decidi: "Rebuild the old client-only app with server rendering, because Google wasn't indexing it well. A slow, heavy scroll: a solid wooden door turning on its hinges. GSAP owns the scroll and Framer only React state — never both on one element.",
      dificil: "I shipped an inverted, Noomo-style scroll and took it out two days later. People got lost, and the reversed DOM broke screen readers and the reading order crawlers see. Nine fixes to make it work were no reason to keep it.",
      fuente: "Lighthouse, mobile · 19/09/2026",
    },
    es: {
      linea: "Un bufete que necesitaba más presencia digital y una web digna de anunciar.",
      mio: "Todo. Fui el único desarrollador: 70 commits entre el 31 de marzo y el 26 de abril de 2026 — la reconstrucción, el movimiento, el SEO y el despliegue en el dominio del bufete.",
      decidi: "Rehacer la app anterior, que solo se pintaba en el cliente, con render en el servidor, porque Google no la indexaba bien. Un scroll lento y pesado: una puerta de madera maciza girando en sus bisagras. GSAP manda en el scroll y Framer solo en el estado de React; nunca los dos en el mismo elemento.",
      dificil: "Monté un scroll invertido al estilo Noomo y lo quité dos días después. La gente se perdía, y el DOM al revés rompía los lectores de pantalla y el orden de lectura de los buscadores. Nueve arreglos para que funcionara no eran razón para quedármelo.",
      fuente: "Lighthouse, móvil · 19/09/2026",
    },
  },
  gruposoluciones: {
    // fuente: C:\clients\GRUPO SOLUCIONES ECONOMICAS\WEB · docs\planes\README.md:23 · 01-branding-logo.md:3,16 · 03-design-system-tokens.md:93 ·
    // 22-handoff-deploy.md:4 · HANDOFF-CRISTIAN\00-LEEME.md:3 · commits 061b87c (≈32 componentes) y e3ddd6f (CSP, 22 páginas) ·
    // docs\marca-ronda4\proceso\{exploracion-16-rutas,tres-rutas-finales}.png (ronda 4) · HANDOFF-CRISTIAN\00-LEEME.md:15 (14 páginas) · Jose 19/09: «una web moderna sin un presupuesto exagerado»
    en: {
      linea: "A modern website for a loan-comparison service in Panamá — without an oversized budget.",
      mio: "The build, the security and the deploy, plus Search Console. Indexation and ads went to a teammate with a handoff package. 14 pages to index, around 32 components, and the browser never calls an outside server.",
      decidi: "The brand first: no copy and no interface until the logo was closed. A tone neither playful nor cold-corporate. A lighter scroll than our own site — this page has to convert, it isn't a portfolio. The calculator estimates and captures the lead.",
      dificil: "The brand took four rounds: sixteen explorations, three final routes. Then production: the site had no security headers at all. It shipped with the strictest CSP of any site we ran at the time.",
      fuente: "Lighthouse, mobile · 19/09/2026",
    },
    es: {
      linea: "Una web moderna para un comparador de préstamos en Panamá, sin un presupuesto exagerado.",
      mio: "La construcción, la seguridad y el despliegue, además de Search Console. La indexación y los anuncios pasaron a una persona del equipo con un paquete de traspaso. 14 páginas para indexar, unos 32 componentes y el navegador no llama a ningún servidor ajeno.",
      decidi: "La marca primero: nada de copy ni de interfaz hasta cerrar el logo. Un tono ni jocoso ni corporativo frío. Un scroll más liviano que el de nuestro sitio, porque esta página tiene que convertir, no es un portafolio. La calculadora estima y capta el contacto.",
      dificil: "La marca necesitó cuatro rondas: dieciséis exploraciones y tres rutas finales. Después, producción: el sitio no tenía ni una cabecera de seguridad. Salió con la CSP más estricta de los sitios que llevábamos entonces.",
      fuente: "Lighthouse, móvil · 19/09/2026",
    },
  },
  niiko: {
    // fuente: C:\niiko\CLAUDE.md:98,117,167 (solo José aprueba merge a main; todo lo externo en inglés) · docs\ESTADO.md:52-59 (502 del 19/07),
    // :296-302 (ocho repos, Apache 2.0, SDK de Python, «todo documentado antes de construir») · BITACORA.md:1545-1556 (plan de cuentas solo en tests) ·
    // packages/contenido/src/proyectos.ts (SDKs, CLI, nodo n8n, MCP; nada se edita ni se borra)
    en: {
      linea: "The operating system Vorluno runs on: clients, billing and work in one ledger.",
      mio: "The architecture and every final call. I decide what gets built, and I'm the only one who approves a merge to main. In production since 2026, with SDKs in TypeScript and Python, a CLI, an n8n node and an MCP server.",
      decidi: "Document everything before building anything. Open eight repositories at once under Apache 2.0 — with a Python SDK too. Everything that faces outward is in English. In the ledger nothing is edited or deleted: a correction is always a new entry.",
      dificil: "On July 19 production went down with a 502: the ORM silently skips a migration that arrives out of order. Now a gate checks the order. And accounting looked empty — the default chart of accounts was only ever created by the tests.",
      fuente: "The niiko repository · 22/08/2026",
    },
    es: {
      linea: "El sistema operativo sobre el que corre Vorluno: clientes, cobros y trabajo en un solo libro mayor.",
      mio: "La arquitectura y la última palabra. Decido qué se construye y soy el único que aprueba un merge a main. En producción desde 2026, con SDKs en TypeScript y Python, una CLI, un nodo de n8n y un servidor MCP.",
      decidi: "Todo documentado antes de construir nada. Abrir ocho repositorios a la vez con Apache 2.0, y también un SDK de Python. Todo lo que mira hacia fuera, en inglés. En el libro mayor nada se edita ni se borra: una corrección es siempre un asiento nuevo.",
      dificil: "El 19 de julio producción cayó con un 502: el ORM se salta en silencio una migración que llega fuera de orden. Ahora un control revisa el orden. Y la contabilidad se veía vacía: el plan de cuentas por defecto solo lo creaban los tests.",
      fuente: "Repositorio de niiko · 22/08/2026",
    },
  },
  vorluno: {
    // fuente: C:\vorluno.dev · docs\redesign\SPEC-HOME-VORLUNO-DEV-2026-07-01.md:3,5,15,18,88-90 · AUDIT-Y-MAPA-301-2026-07-02.md:9-13 ·
    // INVENTARIO-Y-RUMBO-2026-07-02.md:112-120,146-151 · commits 3b13a0c (app nueva 01/07), 0acedb5 (producción 06/07), 038b12c (agua solo escritorio)
    en: {
      linea: "Our previous vorluno.dev, in ASCII monochrome — replaced in September 2026 by the current site.",
      mio: "The redesign and the build: a new Next 16 app started on July 1 and live on July 6, after six or more rounds of mockups. Plus the redirect map that retired every old page.",
      decidi: "Terminal Editorial over figurative ASCII art. Glass as the signature — translucent, so you see what runs underneath. JetBrains Mono with optional display, to protect the LCP. The old Spanish content was retired, not migrated.",
      dificil: "Before turning on Cloudflare's proxy: its managed robots.txt would have added anti-AI rules over our allowlist, and Rocket Loader would have broken React hydration — both off. The ASCII water runs on desktop only, to protect the LCP, with the accessibility gate at 100.",
      fuente: "Lighthouse, mobile · 19/09/2026",
    },
    es: {
      linea: "Nuestro vorluno.dev anterior, en ASCII monocromo, reemplazado en septiembre de 2026 por el sitio actual.",
      mio: "El rediseño y la construcción: una app nueva en Next 16, empezada el 1 de julio y en línea el 6, tras seis rondas de maquetas o más. Y el mapa de redirecciones que retiró cada página vieja.",
      decidi: "Terminal Editorial en lugar de arte ASCII figurativo. El vidrio como firma: translúcido, para ver lo que corre debajo. JetBrains Mono con display opcional, para proteger el LCP. El contenido viejo en español se retiró, no se migró.",
      dificil: "Antes de activar el proxy de Cloudflare: su robots.txt habría añadido reglas contra la IA encima de nuestra lista de permitidos, y Rocket Loader habría roto la hidratación de React; los dos, apagados. El agua ASCII corre solo en escritorio, para proteger el LCP, con el control de accesibilidad en 100.",
      fuente: "Lighthouse, móvil · 19/09/2026",
    },
  },
  mvoom: {
    // fuente: C:\mvoom · docs\product\decisions.md:1118-1124 (ADR-MV064), :1861-1864 (precios v1→v3) · BITACORA.md:253-255 (arte propio) ·
    // memoria project_mvoom_estado.md:22-24 (runPipeline roto 12/09), :49-50 (ENOENT isolator.js), :85 (SSRF), :34 (producción 20/09) · git 07/09 → 23/09/2026
    en: {
      linea: "Motion, taken apart and handed to your AI as numbers.",
      mio: "The product end to end: the engine, the pricing, the site and the deploy. The first commit was on September 7, 2026; thirteen days later it was in production with real users.",
      decidi: "The free tier names the mechanism and the exact numbers are paid — say 'horizontal scroll' and your AI already knows what to ask. Pricing went through three versions until the moat was gone. Its own art: our site is the product's proof.",
      dificil: "On September 12 the pipeline had been broken for a day and no probe noticed — since then there's a suite of end-to-end probes. On launch day every measurement died after the second pass. And I closed a real SSRF.",
      fuente: "mvoom's probes · September 2026",
    },
    es: {
      linea: "El movimiento de una web, desarmado y entregado a tu IA en números.",
      mio: "El producto de punta a punta: el motor, los precios, el sitio y el despliegue. El primer commit fue el 7 de septiembre de 2026; trece días después estaba en producción con usuarios reales.",
      decidi: "Lo gratis nombra el mecanismo y los números exactos se pagan: con decir «scroll horizontal» tu IA ya sabe qué pedir. Los precios pasaron por tres versiones hasta quitar el foso. Arte propio, porque nuestro sitio es la prueba del producto.",
      dificil: "El 12 de septiembre el pipeline llevaba un día roto y ninguna sonda lo vio; desde entonces hay una suite de sondas de punta a punta. El día del lanzamiento toda medición moría tras el segundo pase. Y cerré un SSRF real.",
      fuente: "Sondas de mvoom · septiembre de 2026",
    },
  },
  devcraft: {
    // fuente: C:\vorluno\dev\site\planning\SPEC-HERO-VORLUNO-2026-09-12.md:3-4 · SPEC-PAGINAS-WORK-STUDIO-CONTACT-2026-09-19.md:3,4,8-9 ·
    // SPEC-STUDIO-OBRA-2026-09-20.md:59,92-94 (el origen, de Jose) · SPEC-SECCIONES-2-3-VORLUNO-2026-09-14.md:31 · C:\niiko\docs\BITACORA.md:2192-2196 (521) ·
    // memoria project_devcraft_agency_hero.md:46-47 (trama pre-renderizada)
    en: {
      linea: "Vorluno's site: cinematic, and measured to the frame.",
      mio: "The direction and the build: a new repository from September 12, inheriting nothing from our previous sites, live on vorluno.dev since September 20. And the origin text on /studio: I wrote it, in Spanish.",
      decidi: "The home stops growing; the work gets its own corridor, in the order git dates it. No animation library, only Lenis for the wheel. Every motion carries its duration, curve and frame rate in a spec. What didn't hold up went out: the pixelated halftone, the 3D blocks.",
      dificil: "A deploy compiled inside the server and starved it: vorluno.dev answered 521 and niiko.org took 13 s for fifteen minutes. Since then images are built locally and pushed to our own registry. The color halftone froze phones; the next one is ink only, pre-rendered on phones.",
      fuente: "Measured in the browser and with Lighthouse · 19/09/2026",
    },
    es: {
      linea: "El sitio de Vorluno: cinematográfico, y medido al fotograma.",
      mio: "La dirección y la construcción: un repositorio nuevo desde el 12 de septiembre, sin heredar nada de nuestros sitios anteriores, en vorluno.dev desde el 20. Y el texto del origen en /studio: ese lo escribí yo, en español.",
      decidi: "La home deja de crecer; el trabajo tiene su propio corredor, en el orden que fecha git. Ninguna librería de animación, solo Lenis para la rueda. Cada movimiento lleva su duración, su curva y sus fotogramas en una spec. Lo que no estaba a la altura salió: la trama pixelada, los bloques 3D.",
      dificil: "Un despliegue compiló dentro del servidor y lo dejó sin recursos: vorluno.dev respondía 521 y niiko.org tardaba 13 s durante quince minutos. Desde entonces las imágenes se construyen en local y se suben a un registro propio. La trama a color congelaba los teléfonos; la siguiente va solo en tinta y, en el teléfono, pre-renderizada.",
      fuente: "Medido en el navegador y con Lighthouse · 19/09/2026",
    },
  },
};
