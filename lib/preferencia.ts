/*
  LA ELECCIÓN DE SONIDO (spec §7), por visitante en localStorage. Todo acceso va en try/catch: en una ventana privada de
  Safari, con el almacenamiento bloqueado o en una captura, `localStorage` puede lanzar — entonces se vuelve a preguntar,
  nunca se rompe la página. El almacén se inyecta (probado en bun sin navegador).
*/
export const LLAVE = "swlarot.sonido";
export type Preferencia = "on" | "off";
export type Almacen = { getItem(k: string): string | null; setItem(k: string, v: string): void };

export function leerPreferencia(almacen: () => Almacen): Preferencia | null {
  try {
    const v = almacen().getItem(LLAVE);
    return v === "on" || v === "off" ? v : null;
  } catch {
    return null;
  }
}

export function guardarPreferencia(almacen: () => Almacen, p: Preferencia): boolean {
  try {
    almacen().setItem(LLAVE, p);
    return true;
  } catch {
    return false;
  }
}
