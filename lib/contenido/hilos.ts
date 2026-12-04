/*
  LOS HILOS PROPIOS de developers (Jose 21/09 20:04: «más insights e hilos propios»): notas cortas de ingeniería escritas por Vorluno —
  una idea cada una, con el bug real, la causa verificada y el arreglo tal cual quedó en el código. Nada inventado: cada hilo cita el
  archivo o la medición de donde sale. Conviven con los threads-repo (las 18 notas de github.com/vorluno) en /threads. Markdown
  (lo mismo que un README) para que Readme.tsx los renderice igual.
*/
export type Hilo = { slug: string; titulo: string; tesis: string; fecha: string; etiquetas: readonly string[]; cuerpo: string };

export const HILOS: readonly Hilo[] = [
  {
    slug: "a-stopped-lenis-still-eats-the-wheel",
    titulo: "A stopped Lenis still eats the wheel",
    tesis: "You opened a full-screen menu, stopped the page's smooth scroll, and now the menu itself will not scroll. Nothing is broken. Lenis is doing exactly what it says.",
    fecha: "2026-09-21",
    etiquetas: ["lenis", "scroll", "menu"],
    cuerpo: `## The symptom

A full-screen menu inside \`<nav>\`, \`position: fixed\`, \`overflow: auto\`. The page underneath uses Lenis for the wheel. When the menu opens we call \`lenis.stop()\` so the page stays put. The menu has more content than the viewport — and the wheel does nothing inside it. Touch works. Keyboard works. The wheel is dead.

## The cause, in the source

Lenis 1.3.26, \`onVirtualScroll\`: after it walks the event's \`composedPath()\` looking for \`data-lenis-prevent\`, it checks \`if (this.isStopped || this.isLocked) { event.preventDefault(); return }\`. A stopped instance still listens to the wheel on the whole document and cancels the event — so your nested scroll container never receives it. Stopping Lenis is not the same as Lenis stepping aside.

## The fix that holds

Two lines, both in the direction the library already points:

\`\`\`tsx
<div className="menu" data-lenis-prevent>  {/* the page instance skips this subtree */}
  <div className="menu-cuerpo">…</div>
</div>
\`\`\`

\`\`\`ts
// while the menu is open: its own instance, same feel as the page (lerp 0.06, 0.7×)
const menuLenis = new Lenis({ wrapper: panel, content: cuerpo, lerp: 0.06, wheelMultiplier: 0.7, autoRaf: true });
// on close: menuLenis.destroy()
\`\`\`

\`data-lenis-prevent\` is checked *before* the stopped branch, so the page instance returns early; the nested instance owns the wheel inside the panel. Touch stays native (no \`syncTouch\`), which is what a phone wants.

## What the test asserts

Not "the menu scrolls" — that passed with \`element.scrollTo\`, which bypasses Lenis entirely and hid the bug for a day. The test sends real wheel events (\`page.mouse.wheel\`) and checks that the panel's \`scrollTop\` moved and the page's \`scrollY\` did not.`,
  },
  {
    slug: "the-dot-grid-that-froze-the-phone",
    titulo: "The dot grid that froze the phone",
    tesis: "A canvas effect that runs at 60 fps on a laptop can still hang a phone — not because it draws too often, but because it rebuilds too often, on the one thread the browser cannot spare.",
    fecha: "2026-09-21",
    etiquetas: ["canvas", "performance", "mobile"],
    cuerpo: `## What we built

Team photos rendered as a fine grid of ink dots: one dot per 3 px cell, radius from the pixel's luminance, drawn once into an offscreen canvas as a single \`Path2D\` with ~40 000 arcs, then blitted per frame. On a desktop GPU the per-frame cost is one \`drawImage\`. Idle: zero writes. Measured.

## What the phone saw

Chrome's "This page isn't responding" dialog, and no photo at all. The prebake — building the 40 000-arc path and filling it, twice (ink and colour layers), for three photos — ran on the main thread. On a phone that is one to three seconds per photo. And it ran again on every \`resize\`, which on a phone fires every time the address bar shows or hides while you scroll. The photo never got a chance to paint before the next rebuild.

## The fix that holds

Split the work by where it can run:

- **Desktop (fine pointer):** keep the canvas, drop the colour layer, prebake once per size. One pass, no loop.
- **Touch:** no canvas, no JavaScript. The same grid is rendered at build time (\`sharp\` rasterises the SVG of dots) to a palette PNG (~100 KB) and served through \`<picture>\`:

\`\`\`html
<picture>
  <source media="(pointer: coarse)" srcset="/equipo/jan-gonzalez-trama.png" />
  <img src="/equipo/jan-gonzalez.webp" alt="" />
</picture>
\`\`\`

The browser picks the file; the main thread never hears about it. The photo appears on the phone, every time, with the same look as the canvas.

## The rule we kept

An effect's cost is not its frame time. It is frame time × how often you rebuild × where the rebuild runs. If the answer to "where" is "the main thread on a phone", precompute it or do not ship it.`,
  },
  {
    slug: "cloudflare-kept-the-old-face",
    titulo: "Cloudflare kept the old face",
    tesis: "The fix was in production for seven hours and the client kept seeing the bug. The CDN was doing exactly what we had asked it to do the day before.",
    fecha: "2026-09-21",
    etiquetas: ["cloudflare", "cache", "deploy"],
    cuerpo: `## What happened

A team photo was cropped wrong — the face cut off at the edge. We re-cropped it, committed, deployed. The client reloaded and reported the same cut face. \`git show\` said the file was right. \`curl\` said the server was right. The browser said otherwise.

## The cause

The day before we had written the cache rules on purpose: HTML bypasses the cache (so deploys are instant), \`/_next/static/\` is cached for a year (content-hashed), and images under \`/equipo/\`, \`/video/\` and \`/vorluno/\` are cached for a day. The photo lives under \`/equipo/\` with the same file name before and after the fix. Cloudflare served the old bytes with \`cf-cache-status: HIT\` and an \`Age\` of 25 514 seconds. Correct behaviour, wrong outcome.

## The fix, twice

Immediately: purge the three URLs through the API. Permanently: the choice is between **content-hashed names** (the file changes name when its bytes change — what Next does for \`/_next/static\`) and **purge-on-change** written into the script that produces the file. We went with the second for the team photos, because their names are part of the page's data model, and documented it where the file is generated:

\`\`\`ts
// scripts/equipo.ts
// Al cambiar una foto: purgar https://vorluno.dev/equipo/<archivo> en Cloudflare (la regla cachea /equipo/ un día).
\`\`\`

## The rule we kept

Every cache rule is a promise about when a URL may change. If a file can change without changing its name, either the rule is wrong or the deploy has to purge. Write down which.`,
  },
  {
    slug: "satori-does-not-read-woff2",
    titulo: "Satori does not read woff2",
    tesis: "Generated OpenGraph images fail silently when the font you serve to browsers is not a font the image renderer can parse. The fix is a second copy of the font — in a format the site never ships to users.",
    fecha: "2026-09-21",
    etiquetas: ["opengraph", "fonts", "next"],
    cuerpo: `## The symptom

\`app/opengraph-image.tsx\` with Next's \`ImageResponse\`. Locally: 500, empty body, nothing in the console worth reading. The same component with the font lines removed: 200.

## The cause

\`ImageResponse\` renders with Satori, and Satori parses TTF, OTF and WOFF — not WOFF2. Our fonts are self-hosted WOFF2 through \`next/font/local\`, which is right for the browser and useless for the renderer.

## The fix that holds

Convert once, commit the result, read it from \`public/\` so the standalone image has it too:

\`\`\`bash
python -c "from fontTools.ttLib import TTFont; f=TTFont('cabinet-grotesk-700.woff2'); f.flavor=None; f.save('public/og/cabinet-grotesk-700.ttf')"
\`\`\`

\`\`\`ts
const cabinet = await readFile(join(process.cwd(), "public/og/cabinet-grotesk-700.ttf"));
return new ImageResponse(<div style={{ fontFamily: "Cabinet" }}>…</div>, { width: 1200, height: 630, fonts: [{ name: "Cabinet", data: cabinet, weight: 700, style: "normal" }] });
\`\`\`

Two details that cost us an hour each: \`fetch(new URL("./font.ttf", import.meta.url))\` works in Next's docs and not in a shared package (the asset is not traced); and a dynamic route's \`opengraph-image.tsx\` takes \`params\` directly — \`generateImageMetadata\` is for *several images of one page*, and using it there produced one image per slug per page.`,
  },
];
export const hilo = (slug: string) => HILOS.find((h) => h.slug === slug);
