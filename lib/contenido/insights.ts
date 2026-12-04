import { PROYECTOS } from "./proyectos";

/*
  /insights (21/09/2026; Jose 03:48 → 05:56: «no quiero nada que parezca IA, inspírate de la escritura de Noomo… títulos
  didácticos para que Google sepa describirnos… mencionar Vorluno siempre… casos de cómo es usar WebGL y demás… no quiero
  solo 3, quiero apuntar a todo»). Registro leído en noomoagency.com/insights el 21/09: «we», se empieza por lo que la pieza
  debe hacer sentir y después la mecánica; frases cortas alternadas con una larga; títulos didácticos («How…», «Inside…») o
  de caso con la marca; etiquetas por tema; cierre con «Experience it →» y relacionados. Todo en inglés, firmado José
  González. NADA INVENTADO: cada cifra sale de lo que ya está medido y publicado (`// fuente:` en cada bloque de cifras) —
  lib/proyectos.ts, docs/MEDICION-*.md, las fichas de /work, los repos públicos de github.com/vorluno.
  Estructura: bloques tipados (no MDX) — el mismo patrón del resto del copy del sitio, testeable (buzzwords, fuentes, largo).
*/
/*
  v2 (21/09 14:40, Jose: «el formato de Noomo… fotos y videos demostrativos, creaciones en SVG o videos grabados… usa demasiado el
  morado, rosa y naranja»): cada texto lleva PORTADA (un video real grabado con el motor de mvoom, o una composición generativa en
  SVG con la paleta Espectro — nada de stock ni de IA) y el cuerpo admite `media` (video/imagen con pie). Los `p` y `lista` aceptan
  **negrita** y [enlaces](href) inline (components/insights/Cuerpo.tsx los parsea; nada de HTML crudo).
*/
export type Media = { src: string; webm?: string; poster?: string; alt: string; pie?: string };
export type Portada = { tipo: "video"; src: string; webm: string; poster: string; alt: string } | { tipo: "svg"; nombre: "immersive" | "grants" | "high-end"; alt: string };
export type Bloque =
  | { t: "h2"; texto: string }
  | { t: "p"; texto: string }
  | { t: "lista"; items: readonly string[] }
  | { t: "cifras"; items: readonly { valor: string; etiqueta: string }[]; fuente: string }
  | { t: "cita"; texto: string; quien?: string }
  | { t: "nota"; texto: string }
  | ({ t: "media" } & Media);
export type Insight = {
  slug: string;
  titulo: string;
  entradilla: string;
  etiquetas: readonly string[];
  fecha: string; // ISO
  autor: string;
  portada: Portada;
  bloques: readonly Bloque[];
  /** «Experience it →»: lo real que se puede abrir. */
  experiencia?: { etiqueta: string; href: string };
  relacionados: readonly string[];
};
/** Portada de video desde los casos ya grabados (`public/video/casos/`, motor de mvoom, 19/09) — no se regraba nada. */
const videoDe = (slug: string, alt: string): Portada => { const v = proyecto(slug).video; return { tipo: "video", src: v.mp4, webm: v.webm, poster: v.poster, alt }; };

export const AUTOR = "Vorluno"; // 21/09 20:04 (Jose): «que todos los insights salgan escritos por Vorluno solamente, no por mí»
const cuando = "2026-09-21";
const proyecto = (slug: string) => PROYECTOS.find((p) => p.slug === slug)!;

export const INSIGHTS: readonly Insight[] = [
  {
    slug: "immersive-web-experiences-for-marketing",
    titulo: "Immersive web experiences for marketing: what WebGL actually buys a brand, measured on vorluno.dev",
    entradilla: "Every agency now sells «immersive». Few can tell you what it costs in frames, seconds and layout shifts — or what a brand gets back. We built vorluno.dev as the test bench and measured every part of it. This is the honest version.",
    etiquetas: ["WebGL", "Motion", "Craft", "Marketing"],
    fecha: cuando,
    autor: AUTOR,
    portada: { tipo: "svg", nombre: "immersive", alt: "The word IMMERSIVE set in dots of the Vorluno spectrum, with a tunnel of rings behind it" },
    bloques: [
      { t: "p", texto: "You have seen the pitch. A site that «feels alive», a hero that reacts to the cursor, 3D that «tells your story». And you have seen the other side of it: a laptop fan spinning up, a phone that scrolls like it is under water, a marketing page that scores 30 on Lighthouse and loses the visitor before the first word loads. Both are real. The difference between them is not the technology — it is whether anyone measured." },
      { t: "p", texto: "At Vorluno we build immersive web experiences for marketing the way we build software: **as a route, measured to the frame**. This piece walks through what «immersive» actually means on the web in 2026, where WebGL earns its place, what it costs, and what a brand gets back — using our own site, vorluno.dev, as the worked example, because it is the one we can show you numbers for." },
      { t: "h2", texto: "What an immersive web experience is — and what it is not" },
      { t: "p", texto: "An immersive experience is a page where the visitor is **inside** something instead of reading about it. The camera moves; the content has depth; the scroll is a journey with stops, not a stack of sections. On the web that means three ingredients working together: a real 3D or 2D renderer running in the browser (WebGL, or WebGPU where it is available), a scroll model that turns the wheel into travel instead of jumps, and copy written for the route — a sentence per stop, not a paragraph per screen." },
      { t: "p", texto: "It is **not** a video background. It is not a parallax plugin on a template. And it is not «3D» as decoration: a spinning object that has nothing to do with what the brand sells is the fastest way to look expensive and say nothing. The test we use is simple — cover the effect with your thumb. If the page reads the same, the effect was noise." },
      { t: "media", src: "/video/casos/devcraft.mp4", webm: "/video/casos/devcraft.webm", poster: "/video/casos/devcraft.jpg", alt: "vorluno.dev: the seven-card stack of the hero and the tunnel of water letters that follows it", pie: "vorluno.dev — the hero stack and the WebGL tunnel, recorded as it ships. Every letter is a water surface reacting to the cursor." },
      { t: "h2", texto: "Where WebGL earns its place" },
      { t: "p", texto: "WebGL is a way to draw with the graphics card from a web page. It earns its place when the thing you want to show **cannot be drawn any other way at 60 frames per second**: thousands of moving points, a surface that deforms under the cursor, a camera travelling through depth. On vorluno.dev the second section is a tunnel of letters made of water — the words are the interface, and they ripple where the visitor points. There is no 3D library behind it. We wrote the renderer in plain WebGL2 because the effect needed exactly one thing done well, and a general engine would have shipped a hundred things we did not need." },
      { t: "p", texto: "Where it does **not** earn its place: text, forms, navigation, anything the visitor has to read or fill in. Those stay in the DOM — real HTML that search engines index, screen readers announce and phones render without a GPU. The rule on every Vorluno build is that the decorative layer is `aria-hidden` and the real content is server-rendered underneath it. If the WebGL never loads, the page still says everything it needs to say." },
      { t: "cifras", items: [{ valor: "59.9", etiqueta: "average fps with the camera travelling through the tunnel (p5 59.5)" }, { valor: "59.9", etiqueta: "average fps with the cursor on the water letters (p5 59.2)" }, { valor: "0", etiqueta: "layout shift on the whole page" }], fuente: "docs/MEDICION-SECCIONES.md (GPU real, 19/09/2026); Lighthouse móvil 19/09: CLS 0" },
      { t: "h2", texto: "The three things a brand actually gets" },
      { t: "p", texto: "**Time on the page.** A route has stops, and stops are where people read. On vorluno.dev the third section is five rooms — one camera, five stops, one sentence each — and the visitor cannot skim past a stop the way they skim past a section. That is the honest mechanism behind «engagement»: not a trick, a pace." },
      { t: "p", texto: "**Memory.** People remember what they did, not what they saw. A visitor who moved the letters, who travelled through the rooms, who watched a case play under their scroll, remembers the brand as something they touched. The click-through on a static page is a decision; the same click on an immersive page is a continuation." },
      { t: "p", texto: "**A standard.** The site is the first deliverable a prospect sees from an agency, and it is the only one they can judge before paying. If it runs at 60 frames per second on their phone, the brand has already proven the one thing that matters in software: it survives production. That is why we measure our own site harder than any client's." },
      { t: "media", src: "/video/salas/engineering.mp4", webm: "/video/salas/engineering.webm", poster: "/video/salas/engineering.webp", alt: "One of the five rooms of vorluno.dev, a dark wall with a case playing on it as the camera arrives", pie: "Room 03 of vorluno.dev. The camera arrives, the wall turns dark, a real case plays. One camera, five rooms, one sentence each." },
      { t: "h2", texto: "What it costs — the part nobody publishes" },
      { t: "p", texto: "Immersive has a price, and it is paid in three currencies: frames, seconds and bytes. Frames are what the GPU can draw per second; below 60 the motion stutters and the whole promise collapses. Seconds are what the visitor waits before the first meaningful paint; on a marketing page that is the difference between a lead and a bounce. Bytes are what the phone has to download before any of it runs — a 3D scene can weigh more than the rest of the site combined." },
      { t: "p", texto: "vorluno.dev pays those prices on purpose and we publish the bill. The hero stack, the tunnel and the rooms all hold 60 frames per second on a real GPU. The cursor answers in 350 milliseconds. Layout shift is zero: nothing jumps, ever. And the mobile Lighthouse performance score is 78 — not 95 — because the largest paint is the hero itself, and we decided the hero was worth 4.3 seconds on a slow phone. That is a design decision, written down, not an accident we hope you will not notice." },
      { t: "cifras", items: [{ valor: "60 fps", etiqueta: "in the stack, the tunnel and the rooms (real GPU)" }, { valor: "350 ms", etiqueta: "cursor latency on the water letters" }, { valor: "78", etiqueta: "Lighthouse performance on mobile — with a 4.3 s LCP that is a design decision" }, { valor: "0", etiqueta: "Cumulative Layout Shift" }], fuente: "lib/proyectos.ts (06 this site): docs/MEDICION-HERO.md, docs/MEDICION-SECCIONES.md, Lighthouse móvil 19/09/2026" },
      { t: "h2", texto: "How Vorluno builds one" },
      { t: "lista", items: [
        "**Surface first.** Before any code, the route: how many stops, what each one says, what the camera does between them. A page with no stops does not need WebGL; it needs a writer.",
        "**A prototype the client can scroll**, not a mockup. Motion cannot be approved from a still. We build the throwaway version in a day and measure it on a phone before we build the real one.",
        "**The renderer written for the effect**, not imported. On vorluno.dev that meant plain WebGL2 for the tunnel and a single shared camera for the rooms. Fewer bytes, fewer surprises, and every line of it is ours to fix.",
        "**Real content underneath.** Server-rendered HTML, headings that mean something, alt text on every image, the decorative layer hidden from assistive technology. The immersive page is also the accessible page and the indexable page, or it does not ship.",
        "**Measured before «done».** Frames per second on a real GPU at every stop, cursor latency, layout shift, Lighthouse on mobile — and the numbers go in the case. If a number is bad on purpose, the reason is written next to it.",
      ] },
      { t: "h2", texto: "Should your brand do this?" },
      { t: "p", texto: "Do it if your product is something people need to **feel** before they understand it — a space, a material, a tool that moves, a brand whose whole promise is craft. Do it if the site is the product demo, because nothing else you ship will be seen by more prospects. Do not do it to look modern. Modern is what the template sellers are selling; in a year it will look like a template." },
      { t: "p", texto: "And whoever builds it for you — ask for the numbers. Frames per second on a phone, the largest paint in seconds, the layout shift. If the agency cannot show you those for their own site, they have not measured yours either. Ours are on this page, and on every case we publish." },
      { t: "cita", texto: "Immersive is not an effect you add. It is a route you design, then measure until it holds.", quien: "José González, Vorluno" },
    ],
    experiencia: { etiqueta: "Scroll through vorluno.dev", href: "/" },
    relacionados: ["letters-of-water-webgl-tunnel", "one-camera-five-rooms", "what-a-high-end-website-is-made-of"],
  },
  {
    slug: "mvoom-motion-taken-apart",
    portada: videoDe("mvoom", "mvoom.com scrolled end to end, recorded at 60 fps"),
    titulo: "Motion, taken apart: how Vorluno built mvoom to read a website's movement and hand it to AI as numbers",
    entradilla: "A landing page moves and you feel it in a second. Describing that feeling to a machine used to take a paragraph and a guess. mvoom replaces the guess with a measurement.",
    etiquetas: ["Motion", "AI", "Product", "mvoom"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "Every site we admire has a rhythm you can feel before you can name it. A hero that settles instead of snapping. A list that arrives one line at a time, each line a beat behind the last. When a client says «I want it to feel like that», they mean the rhythm — and until now the only honest answer was to open the site, watch it thirty times, and guess the numbers." },
      { t: "p", texto: "mvoom is the machine that stops guessing. You paste a URL. It opens the page in a real browser, asks the animation engine what it is actually running, and takes the motion apart: which elements move, when, for how long, along which curve, staggered by how much. Then it hands that to an AI as numbers, so the next thing you build can be measured against the thing you liked." },
      { t: "h2", texto: "What it sees that a screenshot cannot" },
      { t: "p", texto: "A screenshot has no time in it. mvoom gives you the exact numbers the page is using: durations in milliseconds, easing curves as cubic-béziers you can paste into a stylesheet, staggers as the delay between siblings — and then shows you the piece running on those numbers, so you can check one against the other. That is the difference between «make the cards fade in» and «900 ms, cubic-bezier(0.16, 1, 0.3, 1), 30 ms apart». The second one ships." },
      { t: "h2", texto: "Fifty probes before every release" },
      { t: "p", texto: "Motion extraction is easy to get almost right, which is the dangerous kind of right. So mvoom carries fifty end-to-end probes — real pages, run through the whole pipeline before every release. If a change makes the engine read a page differently from what a probe expects, the release stops there." },
      { t: "cifras", items: [{ valor: "50", etiqueta: "end-to-end probes run before every release" }, { valor: "credits", etiqueta: "how mvoom is paid: per analysis, no subscription — a free preview first" }], fuente: "lib/proyectos.ts (05 mvoom): las sondas del repo; mvoom.com/pricing (créditos, preview gratis) — sin montos ni lógica de precios (Jose 22/09 02:28)" },
      { t: "h2", texto: "The same engine recorded this site" },
      { t: "p", texto: "Every video on vorluno.dev — the pieces in the stack, the cases in the route — was recorded by mvoom's render engine: the same browser, the same scroll, sixty frames a second, no hand-held camera and no colour grading. We could have staged them. We preferred the videos to be the product doing its job." },
      { t: "p", texto: "mvoom also lives where the work happens. There is an SDK and a CLI for scripts and pipelines, and an MCP server so an agent in your editor can ask «how does this page move?» and get the numbers back inside the conversation. Motion as a measurement, available wherever you write code." },
    ],
    experiencia: { etiqueta: "Open mvoom.com", href: "https://mvoom.com" },
    relacionados: ["what-a-high-end-website-is-made-of", "letters-of-water-webgl-tunnel", "one-camera-five-rooms"],
  },
  {
    slug: "letters-of-water-webgl-tunnel",
    portada: videoDe("devcraft", "The hero and the tunnel of water letters of vorluno.dev, recorded at 60 fps"),
    titulo: "Letters of water: building the WebGL tunnel on vorluno.dev without a 3D library",
    entradilla: "The second screen of vorluno.dev is a sentence you travel through. The letters ripple under your cursor. There is no 3D library behind it — one shader, one quad, and a rule that nothing draws when nothing moves.",
    etiquetas: ["WebGL", "Craft", "Website", "Performance"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "We wanted the statement of the studio to be read the way you walk into a building: one line at a time, each one closer than the last, the whole thing settling when the last line arrives. Not a slideshow. A tunnel. And we wanted the text to feel like it had a surface — water, not glass — so the cursor would leave rings on it." },
      { t: "h2", texto: "Why the text is a texture" },
      { t: "p", texto: "The water effect is a displacement of pixels around the cursor: rings that are born where it passes and fade as they spread, and a lens right under it. In the DOM you can only fake that with SVG filters recalculated on every frame, on the CPU, everywhere on the page. A shader does it for free, but a shader needs pixels — so each line of the statement is rasterised once into a texture, at the exact size it will be drawn, and the tunnel draws textures." },
      { t: "p", texto: "The real text is still in the page. Screen readers read it, Google indexes it, and if WebGL2 is not there the same lines fall back to plain DOM nodes with the same geometry, without the water. Nobody gets a blank screen because their graphics driver is old." },
      { t: "h2", texto: "A camera on one axis" },
      { t: "p", texto: "The tunnel is a straight line. Each plane sits at a fixed depth; the scroll moves the camera forward along z, and the projection is the simplest one there is: scale by one over the distance. Because the camera position is a pure function of scroll progress, scrolling back up undoes the journey exactly — no drift, no accumulated error, no «where am I»." },
      { t: "p", texto: "What makes it feel heavy rather than mechanical is that the camera lags the scroll by a small lerp and the scroll itself is smoothed. Your wheel asks for a position; the camera gets there a beat later. That beat is the difference between a page and a place." },
      { t: "h2", texto: "Nothing draws when nothing moves" },
      { t: "p", texto: "The rule we hold every animated surface on this site to: at rest, zero writes. The tunnel keeps a counter of frames it actually drew, and the test suite scrolls to a plane, moves the cursor away, waits — and asserts the counter did not move. Rings fade, the camera settles, and the GPU goes quiet. Battery is a feature." },
      { t: "cifras", items: [{ valor: "59.9", etiqueta: "average fps with the camera travelling (p5 59.5)" }, { valor: "59.9", etiqueta: "average fps with the cursor on the letters (p5 59.2)" }, { valor: "0", etiqueta: "layout shift on the page" }], fuente: "docs/MEDICION-SECCIONES.md (GPU real, 19/09/2026); Lighthouse móvil 19/09: CLS 0" },
      { t: "p", texto: "We measure it because we would not believe it otherwise. Sixty frames a second on a real GPU with the water running is the number that lets us keep the effect; the day it drops, the effect goes, not the number." },
    ],
    experiencia: { etiqueta: "Scroll the tunnel on vorluno.dev", href: "/" },
    relacionados: ["one-camera-five-rooms", "what-a-high-end-website-is-made-of", "mvoom-motion-taken-apart"],
  },
  {
    slug: "one-camera-five-rooms",
    portada: { tipo: "video", src: "/video/salas/engineering.mp4", webm: "/video/salas/engineering.webm", poster: "/video/salas/engineering.webp", alt: "Room 03 of vorluno.dev: the camera arrives at a dark wall where a case plays" },
    titulo: "One camera, five rooms: why vorluno.dev is a route, not a page",
    entradilla: "After the tunnel, the camera keeps going — sideways. Five rooms, one for each thing the studio does, and the scroll is the walk between them. On a phone it is the same walk, composed for a taller window.",
    etiquetas: ["Interactive", "Motion", "Website", "Mobile"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "A page stacks. A route moves. We did not want «what we do» to be four cards in a row; we wanted the feeling of being taken from one room to the next by someone who knows the building. So when the tunnel ends in clean paper, the same camera turns and travels along x, and each room is a group of planes at different depths — a numeral far away, the text at arm's length, the piece up close." },
      { t: "h2", texto: "Plateaus, not stops" },
      { t: "p", texto: "The camera never halts mechanically. Each room is a plateau in the scroll: the travel takes most of the distance and the plateau the rest, and both ends of the travel are slowed with the same symmetric ease. You arrive the way a heavy dolly arrives. Between rooms, a giant glyph far behind and a card from the stack close in front pass at different speeds — the parallax is what tells your eye the space is real." },
      { t: "p", texto: "The second room is a wall. Ink-dark, edge to edge, with the engineering statement on it and a video that only plays while you are in the room. The nav notices the wall and turns to bone so it stays readable. Leave the room and it goes back to ink." },
      { t: "h2", texto: "The same route on a phone" },
      { t: "p", texto: "The easy move for mobile is to give up: turn the route into a list. We tried it and it looked like a different, worse site. So on a phone the world is the same — the same camera, the same rooms, the same travel — but each room is composed vertically: index on top, text under it, the piece below, stacked from measured heights so nothing overlaps whatever the copy length or the screen. The route is the product; the phone gets the product." },
      { t: "h2", texto: "Read the case, then come back to the same room" },
      { t: "p", texto: "The /work route uses the same camera for six projects. Each stop has a wall in the project's own colour, its name in its own typeface, the three blocks — problem, built, measured — and the piece playing on its own. Open a case, read it, press back: the route drops you in the room you left, without replaying the journey. Small, and the kind of thing you only notice when a site gets it wrong." },
      { t: "cifras", items: [{ valor: "59.9", etiqueta: "average fps travelling from the tunnel to room 03 (p5 59.2)" }, { valor: "59.9", etiqueta: "average fps on the wall with the video playing" }], fuente: "docs/MEDICION-SECCIONES.md, 19/09/2026 (GPU real)" },
    ],
    experiencia: { etiqueta: "Walk the route on /work", href: "/work" },
    relacionados: ["letters-of-water-webgl-tunnel", "what-a-high-end-website-is-made-of", "abogados-pa-editorial-case"],
  },
  {
    slug: "niiko-software-that-survives-production",
    portada: videoDe("niiko", "niiko.org scrolled end to end, recorded at 60 fps"),
    titulo: "Software that survives production: the ledger and the 158 RLS policies behind Niiko",
    entradilla: "The impressive part of a product is the outer layer. Underneath Niiko there is a ledger the database itself keeps honest, a row-level wall between every client, and a rule that nothing is ever edited or deleted.",
    etiquetas: ["Engineering", "Product", "Niiko", "PostgreSQL"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "Niiko is the operating system we built for our own studio — clients, billing, work, one record — and then for other businesses that run on WhatsApp and spreadsheets and the memory of whoever answered the chat. When money and other people's data go through your software, the question is not whether it is fast. It is whether it is still right a year later, after a bad deploy, a restored backup and a thousand corrections." },
      { t: "h2", texto: "A ledger the database enforces" },
      { t: "p", texto: "Every amount in Niiko is a double-entry ledger, and the balance is not something the application promises — it is a constraint the database refuses to break. Nothing in the ledger is edited or deleted. A mistake is corrected by a new entry, with the original left where it was, so the history you audit is the history that happened." },
      { t: "p", texto: "We learned the hard way that «append-only» has to be designed, not declared. The first version blocked its own correction path; the fix was to make the correction another entry, not an update. That lesson is now a public repository with the failing test in it, because a rule without its test is prose." },
      { t: "h2", texto: "One wall per client, inside the database" },
      { t: "p", texto: "Isolation between clients is not a WHERE clause somebody remembers to add. It is row-level security in Postgres: 158 policies, live in production, that decide what a connection can see before any application code runs. The subtle failure — a pooled connection carrying the previous request's identity — has its own probe, because it compiles, the unit tests pass, and the data is crossed." },
      { t: "cifras", items: [{ valor: "158", etiqueta: "RLS policies in production" }, { valor: "210", etiqueta: "ACL rules" }, { valor: "~1,800", etiqueta: "tests" }, { valor: "~350", etiqueta: "architecture decision records" }], fuente: "lib/proyectos.ts (03 Niiko): repo niiko 22/08/2026, docs/BITACORA.md" },
      { t: "h2", texto: "A right to be forgotten that a backup cannot undo" },
      { t: "p", texto: "Personal data in Niiko is encrypted per person. Forgetting someone means destroying their key — and then the restored backup from last month cannot bring them back either, because their rows are noise without it. You cannot delete what you never encrypted per subject; we encrypted per subject." },
      { t: "p", texto: "Billing is idempotent and two-phase: a retry cannot charge twice, and a half-finished operation cannot leave money in a state no human agreed to. None of this is visible in a demo. All of it is why the demo is still true in production." },
      { t: "lista", items: ["Modular micro-kernel: modules with hard boundaries, wired by declarative grants and an event catalog that continuous integration verifies.", "Every public action is one typed method in the SDKs (TypeScript and Python), one command in the CLI, one operation in the n8n node — all generated from the same manifest.", "The lessons are public: ledger invariants, RLS per request, crypto-shredding erasure, idempotency of the effect — each a repository with the test that catches the mistake."] },
    ],
    experiencia: { etiqueta: "Open niiko.org", href: "https://niiko.org" },
    relacionados: ["agents-under-grants", "what-a-high-end-website-is-made-of", "mvoom-motion-taken-apart"],
  },
  {
    slug: "agents-under-grants",
    portada: { tipo: "svg", nombre: "grants", alt: "A grant, drawn: a dotted violet-to-orange field with one gate open and the rest closed" },
    titulo: "Agents under grants: how Niiko lets AI act without letting it charge",
    entradilla: "We wire AI models into the centre of an operation, not as decoration. The model proposes; the code decides. Above a threshold, a human signs — and if there is nobody to sign, nothing gets charged.",
    etiquetas: ["AI", "Engineering", "Niiko", "MCP"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "A language model is fluent at the exact moment it should be silent: it will propose a price, a date or a discount with the same confidence whether or not it has any right to. That is the whole problem with letting it act. So Niiko's agents do not act. They propose a typed intent, and everything that has consequences happens in code that does not care how persuasive the model was." },
      { t: "h2", texto: "The price comes from the database or it does not come" },
      { t: "p", texto: "An agent in Niiko can say «quote this» but cannot say «for $58». The price is looked up, by the code, from the catalog the business maintains. If the lookup fails, the quote fails — loudly, with a refusal that is recorded as carefully as a success. The model may supply search terms, never identifiers; a forged identifier does not compile into anything." },
      { t: "h2", texto: "Capabilities, not permissions" },
      { t: "p", texto: "Each thing an agent may do is a capability with its own cap, in its own unit, granted explicitly. A cap on «messages per hour» and a cap on «dollars per day» are not the same kind of number, and a system that stores them in the same column cannot compare either. Autonomy belongs to the capability, not to the agent: when one degrades, the others keep working." },
      { t: "p", texto: "Above a threshold — the business sets it — a human signature is mandatory. The arguments the model proposed are frozen at that moment, so what the human approves is exactly what executes, not a version the model quietly revised while waiting. Human approval is not a defence on its own; freezing the arguments is." },
      { t: "h2", texto: "The same rules for your agents" },
      { t: "p", texto: "Everything an agent can do inside Niiko is exposed the same way outside it: a remote MCP server (connect Claude or any OAuth-capable client, and every action you grant becomes a tool), SDKs in TypeScript and Python, a CLI, an n8n node. Same manifest, same refusals, same caps. Your agents operate under the rules the business already wrote, not a looser copy of them." },
      { t: "lista", items: ["ratchet — per-capability autonomy for AI agents: caps in their own unit, and refusals you can act on. Open source, on npm.", "typed-refusals, search-terms-not-identifiers, freeze-the-arguments, per-capability-autonomy — public repositories, each one a lesson with its failing test.", "niiko-mcp-server, niiko-sdk-typescript, niiko-sdk-python, niiko-cli, n8n-nodes-niiko — generated from one action manifest."] },
    ],
    experiencia: { etiqueta: "See the repositories on GitHub", href: "https://github.com/vorluno" },
    relacionados: ["niiko-software-that-survives-production", "mvoom-motion-taken-apart", "what-a-high-end-website-is-made-of"],
  },
  {
    slug: "abogados-pa-editorial-case",
    portada: videoDe("abogados", "abogados.pa scrolled end to end, recorded at 60 fps"),
    titulo: "Editorial art direction for a law firm: the abogados.pa case, measured",
    entradilla: "A firm in Panamá needed more than a stronger presence. It needed a website worth announcing. We gave it an editorial rhythm — serif headlines, long reads, motion that waits — and then we measured it.",
    etiquetas: ["Case study", "Editorial", "Panamá", "Next.js"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "Law firms do not need to look fast. They need to look certain. The brief was simple to say and hard to do: a digital presence that a partner would be proud to send to a client, and a launch worth telling people about. Our answer was editorial — the pace of a good magazine, not the pace of a landing page." },
      { t: "h2", texto: "Serif headlines and a long-read rhythm" },
      { t: "p", texto: "The headlines carry the tone: a serif with weight, set large, with room around it. Body copy is set for reading, not scanning, and each section arrives when you reach it, not before. The motion — GSAP and Lenis under Next 15 and React 19 — is there to make the reading feel unhurried; if you notice the motion, we did too much." },
      { t: "p", texto: "The site is deployed on the firm's own domain, on the stack we would choose for our own products: Next, Tailwind, a build that renders the pages ahead of time so the first thing a visitor gets is the page, not a spinner." },
      { t: "h2", texto: "Certainty is also accessibility" },
      { t: "p", texto: "A law firm's visitors include people who read with assistive technology, people on old phones and people in a hurry. An editorial layout earns its keep only if it holds up for all of them: real headings in order, text that stays text, contrast that passes, nothing that moves under the reader. The accessibility score is not a badge — it is the measure of whether the tone we designed reaches everyone the firm wants to reach." },
      { t: "h2", texto: "What it measured" },
      { t: "cifras", items: [{ valor: "67", etiqueta: "Lighthouse performance (mobile)" }, { valor: "95", etiqueta: "Lighthouse accessibility" }, { valor: "2.8 s", etiqueta: "Largest Contentful Paint (mobile)" }, { valor: "0", etiqueta: "Cumulative Layout Shift" }], fuente: "lib/proyectos.ts (01 abogados.pa): Lighthouse móvil 19/09/2026, docs/evidencia/casos" },
      { t: "p", texto: "We publish the numbers because they are the part of the work you cannot see in a screenshot. Sixty-seven on mobile performance is honest for a page that opens with a large serif hero over imagery; zero layout shift is the number that matters to a reader, and it is the one we protect first." },
      { t: "nota", texto: `Project 01 in the route: ${proyecto("abogados").cuando}, client website.` },
    ],
    experiencia: { etiqueta: "Read the case on /work", href: "/work/abogados" },
    relacionados: ["what-a-high-end-website-is-made-of", "one-camera-five-rooms", "letters-of-water-webgl-tunnel"],
  },
  {
    slug: "what-a-high-end-website-is-made-of",
    portada: { tipo: "svg", nombre: "high-end", alt: "The word HIGH-END set in dots of violet, magenta and orange over paper" },
    titulo: "What a high-end website is actually made of — and why Vorluno measures every one",
    entradilla: "«High-end» is not a look. It is a set of decisions you can check: what moves and why, what the page weighs, how it behaves on a phone, what happens at rest. Here is the checklist we hold our own site to.",
    etiquetas: ["Craft", "Performance", "Website", "Panamá"],
    fecha: cuando, autor: AUTOR,
    bloques: [
      { t: "p", texto: "Most of what gets sold as premium web design is a template with a bigger font. You can tell in the first scroll: everything animates, nothing has a reason, and the phone version is a different, sadder site. We build from Panamá for clients anywhere, and the only way to compete with studios ten times our size is to be measurably better on the things that are measurable. So we measure them." },
      { t: "h2", texto: "1. Motion is in the spec, not in the taste" },
      { t: "p", texto: "Every transition on vorluno.dev has a duration, a curve and a frame-rate gate written down before it was built. The stack's entrance is 900 ms on an expo curve, 30 ms apart per card; the cursor follows at 350 ms; the tunnel and the rooms hold sixty frames a second on a real GPU. When a number fails, the effect changes — not the number. Motion you cannot specify is motion you cannot repeat." },
      { t: "h2", texto: "2. At rest, zero" },
      { t: "p", texto: "A page that keeps drawing when nothing moves is burning the visitor's battery to look busy. Every animated surface here keeps a counter of frames it actually wrote, and the test suite asserts that, settled and untouched, the counter stays still. It is the least glamorous rule on this list and the one that separates a demo from a product." },
      { t: "h2", texto: "3. The phone gets the product" },
      { t: "p", texto: "We refused the fallback where the spatial site becomes a list under 900 pixels. The stack, the tunnel, the rooms, the route and the funnel are the same on a phone — composed for a taller window, from measured heights, so nothing overlaps regardless of copy length. If a client sees the site on their phone first, they should see the site." },
      { t: "h2", texto: "4. Real content, real numbers" },
      { t: "p", texto: "Nothing on this site is a placeholder. The videos were recorded by our own render engine from the live products. Every figure — 158 policies, 50 probes, 2.8 seconds — has a source you could ask us for. A number without a source is decoration, and we do not do decoration." },
      { t: "h2", texto: "5. Accessible by construction" },
      { t: "p", texto: "The tunnel's letters are textures, but the text is in the DOM. The decorative canvases are hidden from screen readers; the headings are real headings; the menu is inert when closed and returns focus when it opens and shuts. Accessibility is not a pass we run at the end — it is what makes the fancy version safe to ship." },
      { t: "cifras", items: [{ valor: "60 fps", etiqueta: "in the stack, the tunnel and the rooms (real GPU)" }, { valor: "350 ms", etiqueta: "cursor latency" }, { valor: "0", etiqueta: "layout shift" }, { valor: "78", etiqueta: "Lighthouse performance on mobile — with a 4.3 s LCP that is a design decision" }], fuente: "lib/proyectos.ts (06 this site): docs/MEDICION-HERO.md, docs/MEDICION-SECCIONES.md, Lighthouse móvil 19/09/2026" },
      { t: "p", texto: "That last number is the honest one. The opening sequence holds the pieces back for four seconds on purpose; Lighthouse counts that against us, and we keep it, because a site that opens like a film is the point. High-end is knowing which numbers to lose." },
      { t: "cita", texto: "One studio, one bet: build it the way we'd want it built for us.", quien: "vorluno.dev/studio" },
    ],
    experiencia: { etiqueta: "Start your project", href: "/new-project" },
    relacionados: ["letters-of-water-webgl-tunnel", "one-camera-five-rooms", "abogados-pa-editorial-case"],
  },
  {
    slug: "nine-questions-one-email",
    titulo: "Nine questions, one email: how Vorluno designed a project brief people actually finish",
    entradilla: "Most agency contact forms are a wall. We replaced ours with a route: one question per screen, inside the same water-and-depth world as the home page, ending in a single email you press to send. Here is what each decision was for.",
    etiquetas: ["Product", "Craft", "Motion"],
    fecha: cuando,
    autor: AUTOR,
    portada: { tipo: "svg", nombre: "grants", alt: "Six gates in a row, one open: the shape of a brief that lets one thing through at a time" },
    bloques: [
      { t: "p", texto: "A contact form is the first piece of software a client uses from you. Most agencies treat it as an afterthought — twelve fields, a captcha, a «we'll get back to you». We treated it as the first deliverable. When you press **Start a project** on vorluno.dev you do not land on a form. You land on a route." },
      { t: "h2", texto: "One question per screen, inside the same world" },
      { t: "p", texto: "The brief lives at `/new-project` and it is built with the same renderer as the tunnel on the home page: the question is a texture with water under the cursor, the answer field is real HTML projected just beneath it, and the camera moves **one step forward per answer** instead of scrolling. The next question is already there as a ghost at 8 % opacity; the one you just answered has passed behind the camera. Back brings the camera one step back — nothing is lost, your answers stay." },
      { t: "p", texto: "That is not decoration. A question that arrives alone gets answered alone. Nine screens read as a conversation; twelve fields on one page read as a chore." },
      { t: "h2", texto: "The nine questions, and why those" },
      { t: "lista", items: [
        "**What are you building?** — a website, a product, motion and interaction, a brand and its site, or something else. Picking an option advances the route; there is no «next» button to hunt for.",
        "**What field are you in?** — health, legal, real estate, retail, software, hospitality, education, finance, other. This decides which of our cases we show you back.",
        "**What should this fix or unlock?** — the only long answer. Two or three sentences are plenty; the placeholder gives three real examples so nobody stares at an empty box.",
        "**Who is it for?** — the person on the other side of the screen. One line.",
        "**Which sites do you admire?** — two URLs, both optional. We measure what you admire: sizes, timings, curves, frame rate — with mvoom, our own tool.",
        "**What exists today?** — nothing yet, a site to replace, a product to extend, a brand but no site.",
        "**When do you need it?** — as soon as possible, one to three months, three to six, no date yet.",
        "**Project budget (USD)** — five honest ranges from $2k–10k to $100k+. We ask because a budget is not a price: it is the size of the thing we should propose.",
        "**How do we reach you?** — name, company (optional), email. We write back to that address.",
      ] },
      { t: "h2", texto: "Nothing is sent until you press the button" },
      { t: "p", texto: "The tenth screen is the review: everything you wrote, in one block of text, and a button that opens **one email** to contacto@vorluno.dev with the brief already in the body. No account, no database, no third-party form service sitting between you and us. If your mail client cannot take a long message, «Copy the brief» puts the same text on your clipboard. Reload halfway through and the route resumes where you left it — the answers live in your browser's session, not on our server." },
      { t: "p", texto: "Underneath, every brief is already a typed **Lead** object with stable ids per question, so when Niiko — our own product — takes over the pipeline, the copy of the questions can change without breaking a single record. That is the part a visitor never sees and the part that makes the form survive." },
      { t: "cifras", items: [{ valor: "9", etiqueta: "questions, one per screen, plus a review" }, { valor: "5", etiqueta: "budget ranges, $2k–10k to $100k+" }, { valor: "0", etiqueta: "accounts, databases or form services in the loop" }], fuente: "lib/embudo.ts (PREGUNTAS, PRESUPUESTOS, mailto); SPEC-NEW-PROJECT-2026-09-20.md, decisiones de Jose 20/09/2026" },
      { t: "h2", texto: "What it costs to make a form feel like this" },
      { t: "p", texto: "A brief that lives in the tunnel needs the tunnel's discipline: textures only for the question in view and its neighbours, a hard ceiling of 16 MB of rasters, the water only under a fine pointer, and a plain one-question-per-screen fallback for reduced motion and short viewports. On a phone the same route runs with the title above and the field below, inside the screen — the composition changes, the questions do not." },
      { t: "cita", texto: "The brief is the first thing we build for you. If it feels like a wall, why would the rest feel different?", quien: "Vorluno" },
    ],
    experiencia: { etiqueta: "Start a project", href: "/new-project" },
    relacionados: ["one-camera-five-rooms", "letters-of-water-webgl-tunnel", "niiko-software-that-survives-production"],
  },
  {
    slug: "mobile-is-not-a-smaller-desktop",
    titulo: "Mobile is not a smaller desktop: how vorluno.dev keeps the same route on a phone",
    entradilla: "The easy answer to «what does the WebGL site do on a phone» is a list. We refused it. Every stop of the route — the stack, the tunnel, the rooms, the studio, the brief — exists in portrait, recomposed for the shape of the screen, measured on a real phone, and corrected twice by the person paying for it.",
    etiquetas: ["Motion", "Craft", "WebGL", "Panamá"],
    fecha: cuando,
    autor: AUTOR,
    portada: { tipo: "svg", nombre: "high-end", alt: "A grid of hairlines with three solid blocks of the palette: the same composition, a different frame" },
    bloques: [
      { t: "p", texto: "Most immersive sites have a secret: turn the phone on and the immersive part is gone. The 3D becomes a poster, the route becomes a stack of sections, and the page that won the award is a different page from the one most people see. When we built vorluno.dev we wrote the rule down before the first line: **portrait is the same route, recomposed** — not a fallback." },
      { t: "h2", texto: "One rule: horizontal stays, vertical scales" },
      { t: "p", texto: "The tunnel and the rooms measure the world in viewport widths — the travel between stops, the depth scale, the wall — so on a phone none of that changes. What changes is the vertical: every element's height is expressed as a fraction of the viewport's height *in world units*, computed from the real screen (about 3.0 on a 390 × 844 phone, 1.85 on a tablet). Rotate the device and the same nodes get new coordinates; nothing is rebuilt, nothing falls back to a list." },
      { t: "p", texto: "The hero is the clearest case. On desktop the seven cards fan out to the sides of the title. In portrait the same stack is scaled from the desktop layout — `k = frontal width ÷ 723 px` — so the cards overlap exactly as tightly as they do on a laptop, and the two words of the title land 14 px above the top card and 14 px below the bottom one. The first version left a 120 px band around the stack; the client said it looked «separated». He was right. The second version measured the stack and put the words on it." },
      { t: "h2", texto: "What a real thumb told us" },
      { t: "p", texto: "We first tried syncing touch to the smooth-scroll engine so the phone would feel as «heavy» as the wheel on desktop. On a real phone it felt wrong — «I have to swipe a thousand times», in the client's words — because the finger lost the browser's own inertia. We reverted to native touch the same morning and shortened the scroll tracks instead: the rooms from 720 to 520 screen-heights, the case route to seven stops of 140. The gesture stays the phone's; only the distance changed." },
      { t: "p", texto: "The studio page had a second lesson. On desktop each movement pins a piece while its cells scroll past — the language of the whole page. On a phone, the client asked for nothing to stay pinned: read it once, let it go. So in portrait the pinned piece flows in front of its cells and leaves. Same content, same order, a composition that respects the thumb." },
      { t: "cifras", items: [{ valor: "5", etiqueta: "surfaces recomposed for portrait: hero, rooms, work, studio, brief" }, { valor: "0", etiqueta: "surfaces that fall back to a list because of width (only with reduced motion)" }, { valor: "60 fps", etiqueta: "in the stack, the tunnel and the rooms on a real GPU" }], fuente: "SPEC-RETRATO-2026-09-20.md v0.2; tests/e2e/retrato.spec.ts; docs/MEDICION-SECCIONES.md (19/09/2026)" },
      { t: "h2", texto: "The photo that froze a phone" },
      { t: "p", texto: "The team photos on the studio page are drawn as a fine grid of ink dots. On desktop a canvas builds the grid once per size and never touches it again. On a phone the same build — tens of thousands of dots on the main thread, repeated every time the address bar appeared — made Chrome show «this page isn't responding» and the photos never painted. The fix was not a lighter effect; it was moving the work off the phone entirely: the grid is rendered at build time to a small image and served through `<picture>` only to touch devices. Same look, zero JavaScript, and the photo appears every time." },
      { t: "h2", texto: "How we test it" },
      { t: "lista", items: [
        "A dedicated portrait suite at 390 × 844 with touch emulation: the stack overlaps, the words sit outside it, nothing sits under the navigation bar, nothing overflows the width.",
        "Every route checked for horizontal overflow — `scrollWidth ≤ 390` — on the index, the article, the brief and the studio.",
        "Screenshots at 1440 and 390 before anything is called done, kept in the repository as evidence.",
      ] },
      { t: "cita", texto: "The phone is where most people will meet the site. If the route only exists on a laptop, it does not exist.", quien: "Vorluno" },
    ],
    experiencia: { etiqueta: "Open vorluno.dev on your phone", href: "/" },
    relacionados: ["one-camera-five-rooms", "immersive-web-experiences-for-marketing", "what-a-high-end-website-is-made-of"],
  },
  {
    slug: "seven-screens-of-vorluno-dev-taken-apart",
    titulo: "Seven screens of vorluno.dev, taken apart: what each surface does, and the decision behind it",
    entradilla: "A site is not one idea, it is seven surfaces that have to agree with each other. Here is every screen of vorluno.dev recorded as it ships — the opening, the corridor of work, the studio, the menu, the writing, the developer index and the project form — with the engineering decision that made each one possible.",
    etiquetas: ["Craft", "Motion", "WebGL", "Case"],
    fecha: "2026-09-22",
    autor: AUTOR,
    portada: videoDe("devcraft", "The opening of vorluno.dev: a stack of seven cards settling behind the title"),
    bloques: [
      { t: "p", texto: "Most case studies show you the hero and stop. The hero is the easy part — it is one screen, seen once, with all the attention in the world. The hard part is the other six: the page a visitor reaches after they are already interested, the menu they open twice, the form they fill on a phone with one thumb. Those are the screens that decide whether a site is a demo or a business." },
      { t: "p", texto: "So we recorded all of them. Every clip below is **vorluno.dev in production**, captured in real time at 1440 × 900 — no mockups, no after-effects, no speed ramps. Under each one, the decision that the surface is built on." },

      { t: "h2", texto: "01 — The opening: a stack you can grab" },
      { t: "p", texto: "Seven real cases, stacked with physics. You can grab it, spin it and let it settle; hovering one card stops the rotation and plays that case. It is not a carousel between two states — the stack carries velocity and friction, which is why letting go feels like letting go." },
      { t: "p", texto: "The decision: **the page never writes a frame when nothing changed.** An idle stack is an idle GPU, and the videos stay at `preload=\"none\"` until someone wants one. That is what makes a hero this heavy survive on a laptop battery." },
      { t: "media", src: "/video/casos/devcraft.mp4", webm: "/video/casos/devcraft.webm", poster: "/video/casos/devcraft.jpg", alt: "The home page of vorluno.dev: the card stack, the tunnel of water letters and the five rooms", pie: "The whole home, top to bottom: the stack, the tunnel of water letters, the five rooms. 60 fps on a real GPU, zero layout shift." },

      { t: "h2", texto: "02 — The corridor: work that arrives on its own" },
      { t: "p", texto: "Open /work and the camera travels to the first case by itself, then hands the controls back to you. Each stop plays its own video — and only its own: one video alive at a time, the rest paused and rewound to their first frame, which is also their poster." },
      { t: "p", texto: "The decision: **the entry journey cancels the moment you touch anything.** Wheel, key, pointer, scrollbar — any of them stops the camera where it is. An animation that fights the visitor for control is worse than no animation." },
      { t: "media", src: "/video/paginas/work.mp4", webm: "/video/paginas/work.webm", poster: "/video/paginas/work.jpg", alt: "The work corridor of vorluno.dev travelling from one case to the next", pie: "/work — the camera arrives at the first case, then the corridor is yours." },

      { t: "h2", texto: "03 — The studio: an exhibition, not an About page" },
      { t: "p", texto: "Big things, a lot of air, and text that is revealed rather than shown: each line rises out of a mask, each hairline is drawn from the left, and when a block leaves the screen upwards it retreats the same way it came — the reverse of its own entrance, not a cut." },
      { t: "p", texto: "The decision: **everything is visible without JavaScript and with reduced motion.** The reveal is a progressive enhancement on top of a page that already reads. That is also why it is indexable: real headings, real text, server-rendered." },
      { t: "media", src: "/video/paginas/studio.mp4", webm: "/video/paginas/studio.webm", poster: "/video/paginas/studio.jpg", alt: "The studio page of vorluno.dev scrolling through its movements", pie: "/studio — the opening, the origin, the seven of us, where this is going." },

      { t: "h2", texto: "04 — The menu: a layer of ink underneath" },
      { t: "p", texto: "The menu does not slide in over the page: the page lifts and an ink layer is uncovered beneath it, with the letters of the closing falling into place like blocks. Inside, the panel has its own smooth scrolling — nested, so the page behind it stays exactly where it was." },
      { t: "p", texto: "The decision: **a stopped scroll engine still swallows the wheel.** The panel had to declare itself and run a second instance of its own; without that, scrolling inside the menu did nothing at all. A bug you only find by using your own site." },
      { t: "media", src: "/video/paginas/menu.mp4", webm: "/video/paginas/menu.webm", poster: "/video/paginas/menu.jpg", alt: "The menu of vorluno.dev opening to reveal the ink layer underneath", pie: "The ⋯ menu: the page lifts, the ink layer appears, the closing letters fall." },

      { t: "h2", texto: "05 — Insights: covers that start when you look at them" },
      { t: "p", texto: "Every text has a cover: a real video of the thing it describes, or a generative composition built from our own colour system. On a desktop the cover plays when the cursor arrives; on a phone it plays when it is half on screen and pauses when it leaves." },
      { t: "p", texto: "The decision: **the poster is also an attribute of the video.** Without it the browser paints its own empty grey box for a moment before the first frame exists — and the video is only revealed once there is a frame to show. Small thing, and the difference between polished and rough on a phone." },
      { t: "media", src: "/video/paginas/insights.mp4", webm: "/video/paginas/insights.webm", poster: "/video/paginas/insights.jpg", alt: "The insights index of vorluno.dev and one of its articles", pie: "/insights — the index, the covers, and an article from the inside." },

      { t: "h2", texto: "06 — Developers: the numbers are read, not typed" },
      { t: "p", texto: "developers.vorluno.dev lists our packages, repositories, MCP servers and engineering threads. Downloads and repository counts are not written by hand: a script reads them from GitHub, npm and PyPI and commits the snapshot, so the page is static, instant, and still honest about when it was measured." },
      { t: "p", texto: "The decision: **search without a server.** The index is built at compile time and shipped with the page; pressing `/` focuses it and results appear as you type, offline included." },
      { t: "media", src: "/video/paginas/developers.mp4", webm: "/video/paginas/developers.webm", poster: "/video/paginas/developers.jpg", alt: "The developers site of Vorluno with its search open", pie: "developers.vorluno.dev — the inventory, and the search that never touches the network." },

      { t: "h2", texto: "07 — The project form: one question per plane" },
      { t: "p", texto: "Starting a project is nine questions, and each one is a plane in the same world as the tunnel: the camera travels to the next question instead of scrolling a form. Your answers stay in your own browser, and the last step opens your email client with everything already written — nothing is sent until you press send." },
      { t: "p", texto: "The decision: **the phone keyboard is not a change of scene.** When it opens, the visible viewport loses half its height; re-measuring the world at that moment deformed everything while people were typing. Now it is ignored, the render loop rests, and on touch the whole thing runs without WebGL — the water effect only exists where there is a cursor." },
      { t: "media", src: "/video/paginas/formulario.mp4", webm: "/video/paginas/formulario.webm", poster: "/video/paginas/formulario.jpg", alt: "The project form of vorluno.dev travelling from one question to the next", pie: "/new-project — nine questions, one email, and a camera instead of a scrollbar." },

      { t: "h2", texto: "What it all adds up to" },
      { t: "cifras", items: [
        { valor: "60 fps", etiqueta: "stack, tunnel and rooms, on a real GPU" },
        { valor: "0", etiqueta: "cumulative layout shift" },
        { valor: "350 ms", etiqueta: "cursor latency in the water — heavy on purpose" },
        { valor: "100", etiqueta: "Lighthouse SEO" },
      ], fuente: "docs/MEDICION-HERO.md · MEDICION-SECCIONES.md · Lighthouse 19/09/2026" },
      { t: "p", texto: "One number we do not hide: mobile LCP is 4.3 s, because the opening holds the content until the title lands. We measured it, we chose it, and it sits next to the good numbers on the same page. **A site is a set of decisions someone has to be willing to defend** — that is the whole argument of this one." },
    ],
    experiencia: { etiqueta: "Open vorluno.dev", href: "/" },
    relacionados: ["immersive-web-experiences-for-marketing", "mobile-is-not-a-smaller-desktop", "nine-questions-one-email"],
  },

];

export const porSlug = (slug: string): Insight | undefined => INSIGHTS.find((i) => i.slug === slug);
/** Todas las etiquetas, en orden de aparición. */
export const ETIQUETAS = (): string[] => [...new Set(INSIGHTS.flatMap((i) => i.etiquetas))];
/** Palabras del cuerpo (para el tiempo de lectura y los tests de largo). */
export const palabrasDe = (i: Insight): number => i.bloques.reduce((n, b) => n + ("texto" in b ? b.texto.split(/\s+/).length : "items" in b ? b.items.reduce((m, x) => m + (typeof x === "string" ? x.split(/\s+/).length : x.etiqueta.split(/\s+/).length), 0) : 0), 0) + i.entradilla.split(/\s+/).length;
/** Minutos de lectura a ~200 palabras por minuto (mínimo 2). */
export const minutosDe = (i: Insight): number => Math.max(2, Math.round(palabrasDe(i) / 200));
export const fechaLegible = (iso: string): string => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
