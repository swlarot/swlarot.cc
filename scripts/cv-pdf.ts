/* Comprobaciones del CV en PDF, separadas del script para probarlas en bun sin navegador. */

/** Páginas de un PDF: cuenta los objetos `/Type /Page` (no `/Pages`). Basta para el PDF de Chromium, que no comprime ese diccionario. */
export function paginasPdf(bytes: Uint8Array): number {
  const texto = new TextDecoder("latin1").decode(bytes);
  return (texto.match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length;
}

/** El CV sale con contenido y en una o dos páginas (spec §10: A4, para leerse de un vistazo), salvo otro tope explícito. */
export function validarPdf(bytes: Uint8Array, nombre: string, maximo = 2): void {
  if (bytes.length === 0) throw new Error(`${nombre}: el PDF salió vacío`);
  const n = paginasPdf(bytes);
  if (n < 1 || n > maximo) throw new Error(`${nombre}: ${n} páginas (máximo ${maximo}) — recortar el CV`);
}
