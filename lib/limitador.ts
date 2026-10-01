/** Deja pasar como mucho una llamada cada `ms` (el tic del lápiz al entrar en viñetas: 120 ms, spec §7). */
export function crearLimitador(ms: number): (t: number) => boolean {
  let ultimo = Number.NEGATIVE_INFINITY;
  return (t) => {
    if (t - ultimo < ms) return false;
    ultimo = t;
    return true;
  };
}
