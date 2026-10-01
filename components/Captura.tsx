import { absoluto } from "@vorluno/contenido/medios";

/**
 * Una captura real en dos tintas (spec §4): en reposo, papel y tinta (filtro #dos-tintas); al mirarla —cursor, foco o, en
 * pantallas táctiles, su viñeta a la vista (`data-activa`, ActivarAlVer)— recupera su color. Es la única entrada de color.
 */
export function Captura({ poster }: { poster: { w1440: string; w720: string } }) {
  const src = absoluto(poster.w720);
  const srcSet = `${src} 720w, ${absoluto(poster.w1440)} 1440w`;
  const sizes = "(max-width: 899px) 92vw, 26vw"; // con 100vw un móvil DPR 1,75 pedía el de 1440 (Lighthouse 01/10)
  return (
    <div className="captura" data-captura="">
      <img className="captura-tinta" src={src} srcSet={srcSet} sizes={sizes} alt="" loading="lazy" decoding="async" />
      <img className="captura-color" src={src} srcSet={srcSet} sizes={sizes} alt="" aria-hidden="true" loading="lazy" decoding="async" />
    </div>
  );
}
