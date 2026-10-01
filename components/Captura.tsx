import { absoluto } from "@vorluno/contenido/medios";

/**
 * Una captura real en dos tintas (spec §4): en reposo, papel y tinta (filtro #dos-tintas); al mirarla —cursor, foco o, en
 * pantallas táctiles, su viñeta a la vista (`data-activa`, ActivarAlVer)— recupera su color. Es la única entrada de color.
 */
export function Captura({ poster }: { poster: { w1440: string; w720: string } }) {
  const src = absoluto(poster.w720);
  const srcSet = `${src} 720w, ${absoluto(poster.w1440)} 1440w`;
  const sizes = "(max-width: 899px) 100vw, 26vw";
  return (
    <div className="captura" data-captura="">
      <img className="captura-tinta" src={src} srcSet={srcSet} sizes={sizes} alt="" decoding="async" />
      <img className="captura-color" src={src} srcSet={srcSet} sizes={sizes} alt="" aria-hidden="true" decoding="async" />
    </div>
  );
}
