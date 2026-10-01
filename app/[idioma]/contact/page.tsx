import type { Metadata } from "next";
import Link from "next/link";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { CopiarCorreo } from "@/components/CopiarCorreo";
import { rutaEn } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { CORREO, REDES } from "@/lib/redes";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  return metaDe(idioma, "/contact", { titulo: textos(idioma).contacto.titulo, descripcion: `${CORREO} · X, Instagram, LinkedIn, GitHub: swlarot` });
}

/**
 * p. 06, Contacto (spec §3 y §8): el correo (la viñeta de tinta), los perfiles con rel="me" (los mismos de la Person del
 * JSON-LD), el estudio para proyectos —la venta vive en vorluno.dev, no aquí— y el final del libro, con el personaje que se va.
 */
export default async function Contacto({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma).contacto;
  return (
    <Pagina ruta="/contact" idioma={idioma}>
      <Vineta c="1 / 8" f="1 / 2" tipo="tinta" altoTira="80vw" className="vineta-texto">
        <h1 className="titulo-grande contacto-titulo" tabIndex={-1}>{t.titulo}</h1>
        <p className="contacto-escribe">{t.escribe}</p>
        <p>
          <a className="contacto-correo" href={`mailto:${CORREO}`}>{CORREO}</a>
          <CopiarCorreo correo={CORREO} textos={{ copiar: t.copiar, copiarEtiqueta: t.copiarEtiqueta, copiado: t.copiado }} />
        </p>
      </Vineta>
      <Vineta c="8 / 13" f="1 / 3" altoTira="110vw">
        <Leyenda pos="arriba-izq">{t.leyenda}</Leyenda>
        <Pose id="corazon" className="pose-contacto" />
        <p className="leyenda" data-pos="abajo-izq">
          {t.proyectos}: <a href="https://vorluno.dev/new-project" rel="noopener">vorluno.dev{" "}<span aria-hidden="true">→</span></a>
        </p>
      </Vineta>
      <Vineta c="1 / 4" f="2 / 3" altoTira="70vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.redes}</h2>
        <ul className="contacto-redes">
          {REDES.map((r) => (
            <li key={r.id}><a href={r.href} rel="me noopener"><span>{r.etiqueta}</span><span>{r.usuario}</span></a></li>
          ))}
        </ul>
      </Vineta>
      <Vineta c="4 / 8" f="2 / 3" altoTira="64vw">
        <Pose id="caminando" className="pose-fin" />
        <p className="leyenda contacto-fin">
          {t.fin} <Link href={rutaEn(idioma, "/")} data-fin="">{t.otraVez}{" "}<span aria-hidden="true">→</span></Link>
        </p>
      </Vineta>
    </Pagina>
  );
}
