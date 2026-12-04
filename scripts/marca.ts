/*
  LA MARCA SW (plan 2 Task 11): de los SVG de arte/marca/ (contornos de Archivo 900, la misma familia del sitio, licencia OFL;
  extraídos con fontTools el 01/10/2026 — ver arte/marca/README.md) salen los iconos que sirve Next y la marca de la nav:
    app/icon.svg         ← sw-icono-tinta.svg (la ruta recomendada: la viñeta de tinta)
    app/apple-icon.png   ← 180 px
    app/favicon.ico      ← 16, 32 y 48 px (PNG dentro de ICO)
    lib/marca.generado.ts ← el «SW» ancho de la nav, como trazados (sin depender de que cargue la fuente)
  Correr desde la raíz del repo: node --experimental-strip-types --no-warnings scripts/marca.ts
*/
import sharp from "sharp";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";

const ICONO = "arte/marca/sw-icono-tinta.svg";
const svg = readFileSync(ICONO);
const png = (px: number) => sharp(svg, { density: Math.max(72, (72 * px) / 100 * 4) }).resize(px, px).png().toBuffer();

copyFileSync(ICONO, "app/icon.svg");
await sharp(await png(180)).toFile("app/apple-icon.png");

// ICO con PNG dentro (válido desde Windows Vista y en todos los navegadores): cabecera de 6 bytes + 16 por imagen + los PNG
const tamanos = [16, 32, 48];
const imagenes = await Promise.all(tamanos.map(png));
const cabecera = Buffer.alloc(6 + 16 * tamanos.length);
cabecera.writeUInt16LE(0, 0); cabecera.writeUInt16LE(1, 2); cabecera.writeUInt16LE(tamanos.length, 4);
let desplazamiento = cabecera.length;
tamanos.forEach((t, i) => {
  const o = 6 + 16 * i;
  cabecera.writeUInt8(t, o); cabecera.writeUInt8(t, o + 1); cabecera.writeUInt8(0, o + 2); cabecera.writeUInt8(0, o + 3);
  cabecera.writeUInt16LE(1, o + 4); cabecera.writeUInt16LE(32, o + 6);
  cabecera.writeUInt32LE(imagenes[i].length, o + 8); cabecera.writeUInt32LE(desplazamiento, o + 12);
  desplazamiento += imagenes[i].length;
});
writeFileSync("app/favicon.ico", Buffer.concat([cabecera, ...imagenes]));

// la marca ancha de la nav: viewBox y los dos trazados, para un <svg> en línea con currentColor
const ancho = readFileSync("arte/marca/sw-ancho.svg", "utf8");
const viewBox = /viewBox="([^"]+)"/.exec(ancho)![1];
const grupo = /<g transform="([^"]+)"/.exec(ancho)![1]; // el volteo del eje Y de los contornos de la fuente
const caminos = [...ancho.matchAll(/<path(?: transform="([^"]+)")? d="([^"]+)"\/>/g)].map((m) => ({ transform: m[1] ?? null, d: m[2] }));
writeFileSync("lib/marca.generado.ts", `// Generado por scripts/marca.ts desde arte/marca/sw-ancho.svg — no editar a mano.\nexport const MARCA = ${JSON.stringify({ viewBox, grupo, caminos })} as const;\n`);
console.log(`app/icon.svg, app/apple-icon.png (180), app/favicon.ico (${tamanos.join("/")}), lib/marca.generado.ts (${caminos.length} trazados)`);
