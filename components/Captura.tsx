import type { CSSProperties } from "react";
import { absoluto } from "@vorluno/contenido/medios";
import type { Encuadre } from "@/lib/encuadres";

/**
 * Una captura real en dos tintas (spec §4): en reposo, papel y tinta (filtro #dos-tintas); al mirarla —cursor, foco o, en
 * pantallas táctiles, su viñeta a la vista (`data-activa`, ActivarAlVer)— recupera su color. Es la única entrada de color.
 * Con `encuadre`, en escritorio se acerca sobre el titular del sitio (lib/encuadres.ts).
 */
export function Captura({ poster, encuadre }: { poster: { w1440: string; w720: string }; encuadre?: Encuadre }) {
  const src = absoluto(poster.w720);
  const srcSet = `${src} 720w, ${absoluto(poster.w1440)} 1440w`;
  // con 100vw un móvil DPR 1,75 pedía el de 1440 (Lighthouse 01/10). En escritorio, acercada, el póster se pinta a
  // ancho de celda / `ancho` ≈ 23vw / 0,45 ≈ 50vw (644 px a 1280, 733 a 1440): con DPR 1 basta el de 720; el de 1440
  // llega solo en pantallas grandes o retina, donde hace falta.
  const sizes = encuadre ? "(max-width: 899px) 92vw, 50vw" : "(max-width: 899px) 92vw, 26vw";
  const estilo = encuadre ? ({ "--x": encuadre.x, "--y": encuadre.y, "--ancho": encuadre.ancho } as CSSProperties) : undefined;
  return (
    <div className="captura" data-captura="" data-encuadre={encuadre ? "" : undefined} style={estilo}>
      <img className="captura-tinta" src={src} srcSet={srcSet} sizes={sizes} alt="" loading="lazy" decoding="async" />
      <img className="captura-color" src={src} srcSet={srcSet} sizes={sizes} alt="" aria-hidden="true" loading="lazy" decoding="async" />
    </div>
  );
}
