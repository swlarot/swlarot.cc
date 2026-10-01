/*
  EL PROCESO DE LAS POSES (spec §5), en puro para poder probarlo:
  1. la tinta pasa a alfa: lo oscuro opaco, el crema transparente (niveles 18 %–93 %, medidos el 29/09 en los mockups);
  2. la silueta se rellena de papel para cuando la pose pisa una captura o la viñeta de tinta;
  3. se mide la línea dominante (la barra de «colgado», el borde de «asoma») para empalmarla con un borde real del layout.
*/
export const TINTA = [21, 19, 15] as const;   // #15130F
export const PAPEL = [245, 241, 233] as const; // #F5F1E9

export function alfaDeGris(v: number, bajo = 0.18 * 255, alto = 0.93 * 255): number {
  const t = Math.min(1, Math.max(0, (v - bajo) / (alto - bajo)));
  return Math.round((1 - t) * 255);
}

const umbralizar = (a: Uint8Array, u: number): Uint8Array => Uint8Array.from(a, (v) => (v >= u ? 1 : 0));

/** Máximo (dilatar) o mínimo (erosionar) en una ventana cuadrada de radio r; fuera de la imagen se repite el borde. */
function ventana(m: Uint8Array, w: number, h: number, r: number, max: boolean): Uint8Array {
  if (r === 0) return m;
  const pick = max ? Math.max : Math.min;
  const tmp = new Uint8Array(m.length), out = new Uint8Array(m.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = m[y * w + x];
    for (let d = -r; d <= r; d++) v = pick(v, m[y * w + Math.min(w - 1, Math.max(0, x + d))]);
    tmp[y * w + x] = v;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = tmp[y * w + x];
    for (let d = -r; d <= r; d++) v = pick(v, tmp[Math.min(h - 1, Math.max(0, y + d)) * w + x]);
    out[y * w + x] = v;
  }
  return out;
}

/**
 * La silueta: todo lo que el relleno desde fuera NO alcanza. Se siembra desde el borde superior y los laterales, NO desde el
 * inferior: una figura cortada abajo (camiseta abierta) queda cerrada por el borde de la imagen. El fallo del 29/09 con
 * «corazón» y «pulgar» venía justo de sembrar también por abajo (un marco que abría un pasillo por debajo de la figura).
 */
export function silueta(alfa: Uint8Array, ancho: number, alto: number, umbral = 64, cierre = 3): Uint8Array {
  const tinta = ventana(ventana(umbralizar(alfa, umbral), ancho, alto, cierre, true), ancho, alto, cierre, false);
  const fuera = new Uint8Array(ancho * alto);
  const cola: number[] = [];
  const sembrar = (i: number) => { if (!tinta[i] && !fuera[i]) { fuera[i] = 1; cola.push(i); } };
  for (let x = 0; x < ancho; x++) sembrar(x);
  for (let y = 0; y < alto; y++) { sembrar(y * ancho); sembrar(y * ancho + ancho - 1); }
  while (cola.length) {
    const i = cola.pop()!;
    const x = i % ancho, y = (i - x) / ancho;
    if (x > 0) sembrar(i - 1);
    if (x < ancho - 1) sembrar(i + 1);
    if (y > 0) sembrar(i - ancho);
    if (y < alto - 1) sembrar(i + ancho);
  }
  return Uint8Array.from(fuera, (f) => (f ? 0 : 1));
}

/** RGBA final: dentro de la silueta, papel con la tinta encima (opaco); fuera, tinta con su alfa. */
export function componer(gris: Uint8Array, sil: Uint8Array): Uint8Array {
  const out = new Uint8Array(gris.length * 4);
  for (let i = 0; i < gris.length; i++) {
    const a = alfaDeGris(gris[i]) / 255, o = i * 4;
    if (sil[i]) {
      for (let c = 0; c < 3; c++) out[o + c] = Math.round(PAPEL[c] + (TINTA[c] - PAPEL[c]) * a);
      out[o + 3] = 255;
    } else {
      out[o] = TINTA[0]; out[o + 1] = TINTA[1]; out[o + 2] = TINTA[2];
      out[o + 3] = Math.round(a * 255);
    }
  }
  return out;
}

/** La fila y la columna con más tinta, en fracción 0–1 (la barra de «colgado», el borde que sostiene «asoma»). */
export function lineaDominante(alfa: Uint8Array, ancho: number, alto: number): { fila: number; columna: number } {
  const filas = new Float64Array(alto), columnas = new Float64Array(ancho);
  for (let y = 0; y < alto; y++) for (let x = 0; x < ancho; x++) { const a = alfa[y * ancho + x]; filas[y] += a; columnas[x] += a; }
  const mayor = (v: Float64Array) => v.reduce((m, x, i, arr) => (x > arr[m] ? i : m), 0);
  return { fila: mayor(filas) / (alto - 1), columna: mayor(columnas) / (ancho - 1) };
}
