import type { Metadata } from "next";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { JsonLd } from "@/components/JsonLd";
import { rutaEn } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { personaJsonLd } from "@/lib/persona";
import { textos } from "@/lib/textos";
import { Entrada } from "@/components/Entrada";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  return metaDe(idioma, "/", { descripcion: textos(idioma).meta.descripcion });
}

/** p. 01, la portada (spec §3): el mockup B aprobado el 29/09 — el nombre con el pulgar, y tres puertas. */
export default async function Portada({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma);
  return (
    <>
    <Pagina ruta="/" idioma={idioma} poseSiguiente={false /* spec §4: como mucho tres poses en la portada */}>
      <Vineta c="1 / 8" f="1 / 3" altoTira="150vw">
        <Leyenda pos="arriba-izq">{t.portada.leyenda}</Leyenda>
        <h1 className="titulo-grande portada-titulo" tabIndex={-1}>José{" "}<br />González</h1>
        <p className="portada-lead">{t.portada.lead}</p>
        <Pose id="pulgar" className="pose-portada-pulgar" />
      </Vineta>
      <Vineta c="8 / 13" f="1 / 2" href={rutaEn(idioma, "/work")} altoTira="70vw">
        <Pose id="escritorio" className="pose-portada-escritorio" />
        <Leyenda pos="abajo-der">{t.portada.work}</Leyenda>
      </Vineta>
      <Vineta c="8 / 11" f="2 / 3" href={rutaEn(idioma, "/about")} altoTira="80vw">
        <Pose id="audifonos" className="pose-portada-audifonos" />
        <Leyenda pos="abajo-izq">{t.portada.about}</Leyenda>
      </Vineta>
      <Vineta c="11 / 13" f="2 / 3" tipo="tinta" href={rutaEn(idioma, "/lab")} altoTira="48vw">
        <p className="lab-linea">{t.portada.labLinea}</p>
        <p className="lab-grande">{t.portada.lab}<br /><span aria-hidden="true">→</span></p>
      </Vineta>
      <JsonLd datos={personaJsonLd(idioma)} />
    </Pagina>
    <Entrada idioma={idioma} />
    </>
  );
}
