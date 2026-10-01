import type { CSSProperties, ReactNode } from "react";
import { Nav } from "./Nav";
import { Vineta } from "./Vineta";
import { Leyenda } from "./Leyenda";
import { Pose } from "./Pose";
import { ActivarAlVer } from "./ActivarAlVer";
import { Pasador } from "./Pasador";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { numeroDe, siguiente } from "@/lib/libro";
import { textos } from "@/lib/textos";

/**
 * Una página del libro (spec §3): la nav y la rejilla de 12, compuesta a mano. En la tira (teléfono) la última viñeta es
 * «Next page», con el personaje colgado de su borde superior; en escritorio esa viñeta no existe (display: none).
 */
/** `plantilla`: filas de alto distinto en escritorio (p. ej. "1fr 1fr 1.2fr"); en la tira no aplica. */
export function Pagina({ ruta, idioma, filas = 2, plantilla, poseSiguiente = true, children }: { ruta?: string; idioma: Idioma; filas?: number; plantilla?: string; poseSiguiente?: boolean; children: ReactNode }) {
  const t = textos(idioma);
  const sig = ruta ? siguiente(ruta) : null;
  return (
    <div className="pagina" data-pagina={ruta ?? "fuera"}>
      <Nav ruta={ruta} idioma={idioma} />
      <main className="rejilla" style={{ "--filas": filas, ...(plantilla ? { "--plantilla": plantilla } : {}) } as CSSProperties}>
        {children}
        {sig && (
          <Vineta className="vineta-siguiente" href={rutaEn(idioma, sig.ruta)} altoTira="72vw">
            {poseSiguiente && <Pose id="colgado" ancla="fila" className="pose-siguiente" perezosa />}
            <Leyenda pos="abajo-der">{t.libro.siguiente} <span aria-hidden="true">→</span></Leyenda>
          </Vineta>
        )}
      </main>
      <ActivarAlVer />
      {ruta && numeroDe(ruta) > 0 && <Pasador ruta={ruta} idioma={idioma} />}
    </div>
  );
}
