import type { CSSProperties } from "react";
import { MEDIDAS_POSES, type PoseId } from "@/lib/poses.generado";

/**
 * Una pose del personaje (spec §5): decorativa para lectores de pantalla, siempre dentro de una viñeta que la recorta.
 * `ancla="fila"` sube la imagen hasta que su línea dominante (la barra de «colgado») cae en el borde superior de la viñeta;
 * `ancla="columna"` la empuja a la derecha hasta que su línea (el borde de «asoma») cae en el borde derecho.
 */
export function Pose({ id, className, ancla, perezosa }: { id: PoseId; className?: string; ancla?: "fila" | "columna"; perezosa?: boolean }) {
  const m = MEDIDAS_POSES[id];
  const estilo = ancla === "fila" ? { "--ancla-y": m.fila } : ancla === "columna" ? { "--ancla-x": m.columna } : undefined;
  return (
    <img className={className ? `pose ${className}` : "pose"} src={`/poses/${id}.webp`} width={m.w} height={m.h}
      alt="" aria-hidden="true" decoding="async" loading={perezosa ? "lazy" : undefined} data-pose={id} data-ancla={ancla} style={estilo as CSSProperties | undefined} />
  );
}
