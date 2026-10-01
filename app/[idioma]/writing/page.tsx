import type { Metadata } from "next";
import { INSIGHTS } from "@vorluno/contenido/insights";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { NOTAS_LINKEDIN, TEARDOWNS } from "@/lib/escritos";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  const t = textos(idioma).writing;
  return metaDe(idioma, "/writing", { titulo: t.titulo, descripcion: t.lead });
}

/** «24/09» en los dos idiomas (Panamá: dd/MM). */
const diaMes = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

/**
 * p. 04, Writing (spec §3): los insights escritos para Vorluno (en inglés, en vorluno.dev), mis notas de LinkedIn (en español,
 * firmadas por mí) y los teardowns de developers.vorluno.dev (la viñeta de tinta). Todo enlaza a donde vive; aquí no se copia.
 */
export default async function Writing({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma).writing;
  return (
    <Pagina ruta="/writing" idioma={idioma} filas={3}>
      <Vineta c="1 / 4" f="1 / 4" altoTira="110vw" className="vineta-texto">
        <Leyenda pos="arriba-izq">{t.leyenda}</Leyenda>
        <h1 className="titulo-grande escritos-titulo" tabIndex={-1}>{t.titulo}</h1>
        <p className="escritos-lead">{t.lead}</p>
        <Pose id="lee" className="pose-escritos" />
      </Vineta>
      <Vineta c="4 / 8" f="1 / 4" altoTira="60vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.insights}</h2>
        <ol className="escritos-lista" data-insights="">
          {INSIGHTS.map((i) => (
            <li key={i.slug}><a href={`https://vorluno.dev/insights/${i.slug}`} rel="noopener" lang={idioma === "en" ? undefined : "en"}>{i.titulo}</a></li>
          ))}
        </ol>
      </Vineta>
      <Vineta c="8 / 13" f="1 / 3" altoTira="60vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.notas}{idioma === "en" && <span className="tenue"> · {t.enEspanol}</span>}</h2>
        <ol className="escritos-lista escritos-notas" data-notas="">
          {NOTAS_LINKEDIN.map((n) => (
            <li key={n.id}>
              <time className="escritos-fecha" dateTime={n.fecha}>{diaMes(n.fecha)}</time>{" "}
              <a href={n.href} rel="noopener" lang={idioma === "es" ? undefined : "es"}>{n.texto}</a>
            </li>
          ))}
        </ol>
      </Vineta>
      <Vineta c="8 / 13" f="3 / 4" tipo="tinta" altoTira="50vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.teardowns}</h2>
        <p className="escritos-teardowns">{t.teardownsTexto(TEARDOWNS)}</p>
        <a className="caso-completo" href="https://developers.vorluno.dev/threads" rel="noopener">{t.teardownsEnlace} <span aria-hidden="true">→</span></a>
      </Vineta>
    </Pagina>
  );
}
