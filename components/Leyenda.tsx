import type { ReactNode } from "react";

/** La caja de leyenda (spec §4): el único recurso de texto dentro de las viñetas. Nada de globos. */
export function Leyenda({ pos, children }: { pos: "arriba-izq" | "abajo-der" | "abajo-izq"; children: ReactNode }) {
  return <p className="leyenda" data-pos={pos}>{children}</p>;
}
