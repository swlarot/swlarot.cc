import type { Metadata } from "next";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { VideoAlMirar } from "@/components/VideoAlMirar";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { PUBLICADOS, RETIRADOS } from "@/lib/lab";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  const t = textos(idioma).lab;
  return metaDe(idioma, "/lab", { titulo: t.titulo, descripcion: t.lead });
}

/** Las seis celdas de vídeo, a la derecha del título: tres columnas por dos filas. */
const CELDAS = [["4 / 7", "1 / 2"], ["7 / 10", "1 / 2"], ["10 / 13", "1 / 2"], ["4 / 7", "2 / 3"], ["7 / 10", "2 / 3"], ["10 / 13", "2 / 3"]] as const;
if (PUBLICADOS.length !== CELDAS.length) throw new Error(`lab: ${PUBLICADOS.length} piezas y ${CELDAS.length} celdas — recomponer la página`);

/** «2026-09-14» → «14/09/2026» (Panamá). */
const fecha = (iso: string) => iso.split("-").reverse().join("/");

/**
 * p. 03, Lab (spec §3): arriba, lo que salió a producción en vorluno.dev, cada pieza con su vídeo (quieto en reposo; se mueve al
 * mirarlo, uno a la vez); abajo, en la viñeta de tinta, lo que retiré y por qué.
 */
export default async function Lab({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma);
  return (
    <Pagina ruta="/lab" idioma={idioma} filas={3} plantilla="1.12fr 1.12fr 1fr">
      <Vineta c="1 / 4" f="1 / 3" altoTira="100vw" className="vineta-texto">
        <Leyenda pos="arriba-izq">{t.lab.leyenda}</Leyenda>
        <h1 className="titulo-grande lab-titulo" tabIndex={-1}>{t.lab.titulo}</h1>
        <p className="lab-lead">{t.lab.lead}</p>
        <Pose id="piensa" className="pose-lab" />
      </Vineta>
      {PUBLICADOS.map((p, i) => (
        <Vineta key={p.id} c={CELDAS[i][0]} f={CELDAS[i][1]} altoTira="62vw">
          {i === 0 && <h2 className="solo-lectores">{t.lab.publicados}</h2>}
          {/* el título antes que el vídeo en el DOM: quien lee con lector oye la pieza antes que su botón */}
          <h3 className="leyenda lab-pieza-titulo">
            <a href={p.href} rel="noopener">{p.titulo[idioma]}{" "}<span aria-hidden="true">↗</span></a>
          </h3>
          <VideoAlMirar poster={p.video.posterSet} mp4={p.video.mp4} nombre={p.titulo[idioma]} textos={{ reproducir: t.lab.reproducir, pausar: t.caso.pausar }} sizes="(max-width: 899px) 92vw, 24vw" />
        </Vineta>
      ))}
      <Vineta c="1 / 13" f="3 / 4" tipo="tinta" altoTira="120vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.lab.retirados}</h2>
        <ol className="lab-retirados" data-retirados="">
          {RETIRADOS.map((r) => (
            <li key={r.id}>
              <time dateTime={r.fecha}>{fecha(r.fecha)}</time>
              <strong>{r.nombre[idioma]}</strong>
              <p>{r.porque[idioma]}</p>
            </li>
          ))}
        </ol>
      </Vineta>
    </Pagina>
  );
}
