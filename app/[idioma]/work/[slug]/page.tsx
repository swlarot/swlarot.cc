import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { PROYECTOS, proyectoPorSlug } from "@vorluno/contenido/proyectos";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { VideoAlMirar } from "@/components/VideoAlMirar";
import { IDIOMAS } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { cuandoEn } from "@/lib/fechas";
import { etiquetaMedida } from "@/lib/medidas";
import { CASOS_AUTOR, BLOQUES } from "@/lib/casos-autor";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return IDIOMAS.flatMap((idioma) => PROYECTOS.map((p) => ({ idioma, slug: p.slug })));
}

async function leer(params: Props["params"]) {
  const idioma = await idiomaDe(params);
  const { slug } = await params;
  const p = proyectoPorSlug(slug);
  if (!p) notFound();
  return { idioma, p, caso: CASOS_AUTOR[p.slug][idioma] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma, p, caso } = await leer(params);
  return metaDe(idioma, `/work/${p.slug}`, { titulo: `${p.titulo} — ${textos(idioma).work.titulo}`, descripcion: caso.linea });
}

/** El nombre del proyecto puede cortarse antes de cada punto («gruposolucionespa<wbr>.com»), nunca dentro de una palabra. */
function conCortes(titulo: string) {
  const trozos = titulo.split(".");
  return trozos.map((t, i) => (i === 0 ? t : <span key={i}><wbr />.{t}</span>));
}
const largoMayor = (titulo: string) => Math.max(...titulo.split(/[\s.]/).map((w) => w.length));

/** Las celdas del bloque de texto en la fila 2 (la última es la viñeta de tinta: lo difícil es el acento de la página). */
const CELDAS_BLOQUE = { mio: "1 / 4", decidi: "4 / 7", dificil: "7 / 10" } as const;

/** p. 02.x, un proyecto en mi versión (spec §3): qué fue mío, qué decidí, lo difícil y lo medido; el caso completo vive en vorluno.dev. */
export default async function Caso({ params }: Props) {
  const { idioma, p, caso } = await leer(params);
  const t = textos(idioma);
  return (
    <Pagina ruta={`/work/${p.slug}`} idioma={idioma}>
      <Vineta c="1 / 5" f="1 / 2" altoTira="64vw" className="vineta-texto">
        <Leyenda pos="arriba-izq">{t.work.tipos[p.tipo]} · {cuandoEn(idioma, p.cuando)}</Leyenda>
        <h1 className="caso-titulo" tabIndex={-1} style={{ "--largo": largoMayor(p.titulo) } as CSSProperties}>{conCortes(p.titulo)}</h1>
        <p className="caso-linea">{caso.linea}</p>
      </Vineta>
      <Vineta c="5 / 8" f="1 / 2" altoTira="78vw">
        <Pose id="escritorio" className="pose-caso" />
        {p.url && (
          <p className="leyenda" data-pos="abajo-der">
            <a href={p.url} rel="noopener" aria-label={`${t.caso.visitar} ${p.url.replace(/^https:\/\//, "")}`}>{p.url.replace(/^https:\/\//, "")}{" "}<span aria-hidden="true">↗</span></a>
          </p>
        )}
      </Vineta>
      <Vineta c="8 / 13" f="1 / 2" altoTira="62vw">
        <VideoAlMirar poster={p.video.posterSet} mp4={p.video.mp4} nombre={p.titulo} textos={{ reproducir: t.caso.reproducir, pausar: t.caso.pausar }} />
      </Vineta>
      {BLOQUES.map((b) => (
        <Vineta key={b} c={CELDAS_BLOQUE[b]} f="2 / 3" tipo={b === "dificil" ? "tinta" : "papel"} altoTira="40vw" className="vineta-texto">
          <h2 className="caso-rotulo">{t.caso[b]}</h2>
          <p className="caso-texto">{caso[b]}</p>
        </Vineta>
      ))}
      <Vineta c="10 / 13" f="2 / 3" altoTira="40vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.caso.medido}</h2>
        <dl className="caso-cifras">
          {p.medido.map((m) => (
            <div key={m.etiqueta}><dt>{etiquetaMedida(idioma, m.etiqueta)}</dt><dd>{m.valor}</dd></div>
          ))}
        </dl>
        <p className="caso-fuente">{caso.fuente}</p>
        <a className="caso-completo" href={`https://vorluno.dev/work/${p.slug}`} rel="noopener">{t.caso.completo} <span aria-hidden="true">→</span></a>
      </Vineta>
    </Pagina>
  );
}
