"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pagina } from "./Pagina";
import { Vineta } from "./Vineta";
import { Pose } from "./Pose";
import { rutaInterna, rutaEn } from "@/lib/idioma";
import { textos } from "@/lib/textos";

/** La 404 del libro (spec §3): una viñeta y el personaje asomándose por su borde derecho. */
export function NoEncontrada() {
  const { idioma } = rutaInterna(usePathname() ?? "/");
  const t = textos(idioma);
  return (
    <Pagina idioma={idioma} filas={1}>
      <Vineta c="1 / 13" f="1 / 2" altoTira="120vw">
        <h1 className="titulo-grande no-encontrada-titulo" tabIndex={-1}>{t.noEncontrada.titulo}</h1>
        <Link className="mono no-encontrada-volver" href={rutaEn(idioma, "/")}>{t.noEncontrada.volver} <span aria-hidden="true">→</span></Link>
        <Pose id="asoma" ancla="columna" className="pose-404" />
      </Vineta>
    </Pagina>
  );
}
