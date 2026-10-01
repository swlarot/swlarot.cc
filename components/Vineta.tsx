import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type Props = {
  /** columnas y filas de la rejilla de 12 (p. ej. "1 / 8"); en la tira se ignoran */
  c?: string; f?: string;
  tipo?: "papel" | "tinta";
  href?: string; externo?: boolean;
  /** alto de la viñeta en la tira (teléfonos), p. ej. "70vw" */
  altoTira?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Una viñeta (spec §4): borde de tinta de 3 px dibujado por `.vineta-borde` (encima del contenido, para que recorte a la
 * pose con nitidez y para poder trazarlo al entrar), contenido en `.vineta-contenido`. Si lleva `href`, la viñeta entera es
 * el enlace.
 */
export function Vineta({ c = "auto", f = "auto", tipo = "papel", href, externo, altoTira, className, children }: Props) {
  const estilo = { "--c": c, "--f": f, ...(altoTira ? { "--alto-tira": altoTira } : {}) } as CSSProperties;
  const clase = className ? `vineta ${className}` : "vineta";
  const interior = (
    <>
      <div className="vineta-contenido">{children}</div>
      <span className="vineta-borde" aria-hidden="true" />
    </>
  );
  if (href && externo) return <a className={clase} style={estilo} href={href} data-vineta="" data-tipo={tipo}>{interior}</a>;
  if (href) return <Link className={clase} style={estilo} href={href} data-vineta="" data-tipo={tipo}>{interior}</Link>;
  return <section className={clase} style={estilo} data-vineta="" data-tipo={tipo}>{interior}</section>;
}
