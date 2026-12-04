/*
  LAS POSES DEL SITIO (spec §5). Lee arte/poses/<id>.jpg (los originales de Jose, versionados) y escribe:
  - public/poses/<id>.webp — tinta separada + silueta de papel, ≤ 1200 px por lado;
  - lib/poses.generado.ts — ancho, alto y la línea dominante (fila, columna) de cada pose, para <img width height> y anclas.
  `--hoja` deja además tmp/poses-hoja.png (todas sobre gris): una silueta abierta se ve gris por dentro.
  Correr desde la raíz del repo: node --experimental-strip-types --no-warnings scripts/poses.ts [--hoja]
*/
import sharp from "sharp";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { alfaDeGris, silueta, componer, lineaDominante } from "../lib/poses-proceso.ts";

const ENTRADA = "arte/poses", SALIDA = "public/poses", LADO_MAX = 1200;
/** Cierre morfológico por pose (radio en px a 1200): 3 por defecto. «escritorio» tiene huecos de más de 6 px donde la
 *  espalda toca la silla y la mesa; con 8 la camiseta queda cerrada (área de la silueta del 20 % al 33 %, medido 29/09). */
const CIERRE: Record<string, number> = { escritorio: 8 };
mkdirSync(SALIDA, { recursive: true });
const medidas: Record<string, { w: number; h: number; fila: number; columna: number }> = {};

for (const archivo of readdirSync(ENTRADA).filter((f) => f.endsWith(".jpg")).sort()) {
  const id = archivo.replace(/\.jpg$/, "");
  const { data, info } = await sharp(`${ENTRADA}/${archivo}`)
    .resize({ width: LADO_MAX, height: LADO_MAX, fit: "inside", withoutEnlargement: true })
    .toColourspace("b-w").raw().toBuffer({ resolveWithObject: true });
  if (info.channels !== 1) throw new Error(`${id}: se esperaba 1 canal, llegaron ${info.channels}`);
  const gris = new Uint8Array(data.buffer, data.byteOffset, data.length);
  const alfa = Uint8Array.from(gris, (v) => alfaDeGris(v)); // ¡no gris.map(alfaDeGris): map pasa el índice como 2.º argumento!
  const rgba = componer(gris, silueta(alfa, info.width, info.height, 64, CIERRE[id] ?? 3));
  await sharp(Buffer.from(rgba), { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${SALIDA}/${id}.webp`);
  const l = lineaDominante(alfa, info.width, info.height);
  medidas[id] = { w: info.width, h: info.height, fila: Number(l.fila.toFixed(4)), columna: Number(l.columna.toFixed(4)) };
  console.log(`${id}.webp ${info.width}×${info.height} · línea fila ${medidas[id].fila} columna ${medidas[id].columna}`);
}

writeFileSync("lib/poses.generado.ts", `// GENERADO por scripts/poses.ts — no editar a mano.\nexport const MEDIDAS_POSES = ${JSON.stringify(medidas, null, 2)} as const;\nexport type PoseId = keyof typeof MEDIDAS_POSES;\n`);

if (process.argv.includes("--hoja")) {
  const ids = Object.keys(medidas).sort(), lado = 300, cols = 4, filas = Math.ceil(ids.length / cols);
  const capas = await Promise.all(ids.map(async (id, i) => ({
    input: await sharp(`${SALIDA}/${id}.webp`).resize(lado, lado, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(),
    left: (i % cols) * lado, top: Math.floor(i / cols) * lado,
  })));
  mkdirSync("tmp", { recursive: true });
  await sharp({ create: { width: cols * lado, height: filas * lado, channels: 4, background: "#9A9489" } }).composite(capas).png().toFile("tmp/poses-hoja.png");
  console.log("hoja: tmp/poses-hoja.png");
}
