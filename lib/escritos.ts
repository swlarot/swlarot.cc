import { INVENTARIO } from "@vorluno/contenido/inventario";
import { HILOS } from "@vorluno/contenido/hilos";

/*
  WRITING (spec §3 y §10): lo que escribo y dónde vive. Los insights de vorluno.dev salen firmados por Vorluno (Jose 21/09) y aquí se
  presentan como «Written for Vorluno»; las notas de LinkedIn sí van firmadas por mí; los teardowns son las notas de ingeniería de
  developers.vorluno.dev.

  NOTAS_LINKEDIN: mis posts técnicos, leídos de mi perfil guardado el 29/09/2026 (Downloads/«José Luis González Montenegro _
  LinkedIn.html»). El texto es mi primera frase, tal cual salvo la ortografía («Rediseñé», el «¿» de apertura). Fuera a propósito:
  el post de opinión sobre el mercado laboral (24/09) y el comentario sobre NOOA de NVIDIA (17/09) — Writing es ingeniería.
  La fecha sale del propio id de LinkedIn (los 41 bits altos son milisegundos desde 1970): `fechaDeActividad`.
*/
export type NotaLinkedin = { id: string; fecha: string; texto: string; href: string };

const nota = (id: string, fecha: string, texto: string): NotaLinkedin => ({ id, fecha, texto, href: `https://www.linkedin.com/feed/update/urn:li:activity:${id}/` });

export const NOTAS_LINKEDIN: readonly NotaLinkedin[] = [
  nota("7509044434026704896", "2026-09-24", "Escribimos sobre la realidad de construir experiencias web inmersivas y qué aporta realmente WebGL a una marca cuando dejas de lado los adornos vacíos."),
  nota("7509042279274397696", "2026-09-24", "He creado refusals-you-can-act-on, una solución pensada para que los agentes de IA no colapsen ni entren en bucles cuando una acción es denegada."),
  nota("7509040881220554752", "2026-09-24", "En la seguridad y gobernanza de agentes de IA (agent safety), solemos definir restricciones en dólares o en número total de tokens."),
  nota("7509039168820310017", "2026-09-24", "Cómo convertir tu CRM y facturación en herramientas nativas para agentes de IA sin romper permisos."),
  nota("7509036707535745024", "2026-09-24", "El problema silencioso de los sistemas distribuidos: ¿tu efecto es realmente idempotente o solo estás cacheando respuestas?"),
  nota("7509033299655356416", "2026-09-24", "¿Cómo dar autonomía real a un agente de Inteligencia Artificial sin perder el control de su ejecución?"),
  nota("7508113022075375616", "2026-09-22", "Rediseñé la web de Vorluno desde cero."),
];

/** El día (en Panamá, UTC−5) en que se publicó una actividad de LinkedIn, sacado de su id. */
export function fechaDeActividad(id: string): string {
  const ms = Number(BigInt(id) >> 22n);
  return new Date(ms - 5 * 3600_000).toISOString().slice(0, 10);
}

/** Los teardowns de developers.vorluno.dev/threads: las notas de los repos de github.com/vorluno más los hilos propios. */
export const TEARDOWNS = INVENTARIO.repos.filter((r) => r.proyecto === "notes").length + HILOS.length;
