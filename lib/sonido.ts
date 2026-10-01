/*
  EL MOTOR DE SONIDO (spec §7): Web Audio del navegador, sin librerías ni archivos — los cuatro sonidos se SINTETIZAN
  (ruido filtrado y osciladores con envolvente): sin licencias ni peso que bajar. Si Jose graba los suyos, se añade una
  receta de tipo buffer sin tocar a quien llama. Volumen global bajo. El contexto se crea en el primer gesto (desbloquear).
*/
export type NombreSonido = "papel" | "lapiz" | "sello" | "boligrafo";
export const VOLUMEN = 0.18;

export type Contexto = Pick<AudioContext, "currentTime" | "sampleRate" | "state" | "destination" | "resume" | "suspend" | "createGain" | "createBiquadFilter" | "createOscillator" | "createBuffer" | "createBufferSource">;

type Receta = {
  ruido?: { duracion: number; filtro: BiquadFilterType; frecuencia: number; q: number; ganancia: number };
  tono?: { tipo: OscillatorType; desde: number; hasta: number; duracion: number; ganancia: number };
  ataque: number;
  caida: number;
};

export const RECETAS: Record<NombreSonido, Receta> = {
  papel: { ruido: { duracion: 0.18, filtro: "bandpass", frecuencia: 2600, q: 0.8, ganancia: 0.9 }, ataque: 0.02, caida: 0.16 },
  lapiz: { ruido: { duracion: 0.03, filtro: "highpass", frecuencia: 5200, q: 0.7, ganancia: 0.5 }, ataque: 0.002, caida: 0.028 },
  sello: { ruido: { duracion: 0.07, filtro: "lowpass", frecuencia: 900, q: 0.9, ganancia: 0.6 }, tono: { tipo: "sine", desde: 140, hasta: 70, duracion: 0.09, ganancia: 0.7 }, ataque: 0.003, caida: 0.085 },
  boligrafo: { ruido: { duracion: 0.012, filtro: "highpass", frecuencia: 3200, q: 1.2, ganancia: 0.7 }, tono: { tipo: "square", desde: 2400, hasta: 1800, duracion: 0.01, ganancia: 0.08 }, ataque: 0.001, caida: 0.012 },
};

export function crearMotor(nuevoContexto: () => Contexto, { reposoMs = 600 }: { reposoMs?: number } = {}) {
  let ctx: Contexto | null = null;
  let activo = false;
  let reposo: ReturnType<typeof setTimeout> | undefined;
  /** En reposo el hilo de audio se apaga (spec §6: nada trabaja con la página quieta); vuelve al tocar otro sonido. */
  const dormir = () => { clearTimeout(reposo); if (ctx?.state === "running") void ctx.suspend(); };
  const ruidos = new Map<number, AudioBuffer>();

  const ruidoBlanco = (c: Contexto, seg: number): AudioBuffer => {
    const guardado = ruidos.get(seg);
    if (guardado) return guardado;
    const b = c.createBuffer(1, Math.ceil(c.sampleRate * seg), c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ruidos.set(seg, b);
    return b;
  };

  /**
   * Solo dentro de un gesto (clic o tecla): crea el contexto o lo reanuda. Si el navegador no deja crear audio (política,
   * audio desactivado), se sigue sin sonido: nunca lanza, para que la entrada se cierre igual.
   */
  const desbloquear = () => {
    try {
      ctx ??= nuevoContexto();
      if (ctx.state === "suspended") void ctx.resume();
    } catch {
      ctx = null;
    }
  };

  /** Programa el sonido; si el contexto aún se está reanudando, suena en cuanto arranque. Devuelve si se programó. */
  const tocar = (nombre: NombreSonido): boolean => {
    if (!activo || !ctx || ctx.state === "closed") return false;
    if (ctx.state === "suspended") void ctx.resume();
    clearTimeout(reposo);
    reposo = setTimeout(dormir, reposoMs);
    const r = RECETAS[nombre], t = ctx.currentTime;
    const salida = ctx.createGain();
    salida.gain.setValueAtTime(0, t);
    salida.gain.linearRampToValueAtTime(VOLUMEN, t + r.ataque);
    salida.gain.exponentialRampToValueAtTime(0.0001, t + r.ataque + r.caida);
    salida.connect(ctx.destination);
    if (r.ruido) {
      const f = ctx.createBiquadFilter();
      f.type = r.ruido.filtro; f.frequency.value = r.ruido.frecuencia; f.Q.value = r.ruido.q;
      const g = ctx.createGain(); g.gain.value = r.ruido.ganancia;
      const s = ctx.createBufferSource(); s.buffer = ruidoBlanco(ctx, r.ruido.duracion);
      s.connect(f).connect(g).connect(salida);
      s.start(t); s.stop(t + r.ruido.duracion);
    }
    if (r.tono) {
      const o = ctx.createOscillator(); o.type = r.tono.tipo;
      o.frequency.setValueAtTime(r.tono.desde, t);
      o.frequency.exponentialRampToValueAtTime(r.tono.hasta, t + r.tono.duracion);
      const g = ctx.createGain(); g.gain.value = r.tono.ganancia;
      o.connect(g).connect(salida);
      o.start(t); o.stop(t + r.tono.duracion);
    }
    return true;
  };

  return {
    get activo() { return activo; },
    get estado(): AudioContextState | "sin-contexto" { return ctx?.state ?? "sin-contexto"; },
    fijarActivo(v: boolean) { activo = v; if (!v) dormir(); },
    desbloquear,
    tocar,
    suspender() { if (ctx?.state === "running") void ctx.suspend(); },
    reanudar() { if (activo && ctx?.state === "suspended") void ctx.resume(); },
  };
}
export type Motor = ReturnType<typeof crearMotor>;
