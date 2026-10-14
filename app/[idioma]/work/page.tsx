import type { Metadata } from "next";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { Captura } from "@/components/Captura";
import { ENCUADRES } from "@/lib/encuadres";
import { rutaEn } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { cuandoEn } from "@/lib/fechas";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string }> };

/** Las seis celdas de proyecto, a la derecha de la viñeta del título (que ocupa las dos filas: la protagonista). */
const CELDAS = [["4 / 7", "1 / 2"], ["7 / 10", "1 / 2"], ["10 / 13", "1 / 2"], ["4 / 7", "2 / 3"], ["7 / 10", "2 / 3"], ["10 / 13", "2 / 3"]] as const;
if (PROYECTOS.length !== CELDAS.length) throw new Error(`work: ${PROYECTOS.length} proyectos y ${CELDAS.length} celdas — recomponer la página`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  const t = textos(idioma).work;
  return metaDe(idioma, "/work", { titulo: t.titulo, descripcion: t.leyenda });
}

/** p. 02, Work (spec §3): cada proyecto abre mi versión del caso (/work/<slug>); el caso completo sigue en vorluno.dev. */
export default async function Work({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma);
  return (
    <Pagina ruta="/work" idioma={idioma}>
      <Vineta c="1 / 4" f="1 / 3" altoTira="118vw">
        <h1 className="titulo-grande work-titulo" tabIndex={-1}>{t.work.titulo}</h1>
        <p className="work-leyenda-texto">{t.work.leyenda}</p>
        <Pose id="cuaderno" className="pose-work-cuaderno" />
      </Vineta>
      {PROYECTOS.map((p, i) => (
        <Vineta key={p.slug} c={CELDAS[i][0]} f={CELDAS[i][1]} href={rutaEn(idioma, `/work/${p.slug}`)} altoTira="64vw">
          <Captura poster={p.video.posterSet} encuadre={ENCUADRES[p.slug]} />
          <Leyenda pos="abajo-izq">
            <span className="leyenda-titulo">{p.titulo}</span><br />
            {t.work.tipos[p.tipo]} · {cuandoEn(idioma, p.cuando)}
            <span className="solo-lectores"> — {t.work.abrir}</span>
          </Leyenda>
        </Vineta>
      ))}
    </Pagina>
  );
}
