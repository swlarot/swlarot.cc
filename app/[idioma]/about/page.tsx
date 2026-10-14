import type { Metadata } from "next";
import { ORIGEN } from "@vorluno/contenido/origen";
import { Pagina } from "@/components/Pagina";
import { Vineta } from "@/components/Vineta";
import { Leyenda } from "@/components/Leyenda";
import { Pose } from "@/components/Pose";
import { idiomaDe } from "@/lib/idioma-servidor";
import { metaDe } from "@/lib/og";
import { EMPLEOS, ESTUDIOS, CERTIFICACIONES, HACKATONES, STACK, TITULAR, mes, periodoDe } from "@/lib/trayectoria";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  return metaDe(idioma, "/about", { titulo: textos(idioma).about.titulo, descripcion: TITULAR[idioma] });
}

/**
 * p. 05, About (spec §3). Desde el 13/10/2026 lee el CV de Jose (lib/trayectoria.ts) y va en cuatro filas de alto distinto
 * (medidas para que el texto quepa de 1024×768 a 1920×1080, también en portátiles de 657 px de alto): el título con el CV
 * (lo que busca quien recluta) y «piensa» en la columna libre; el origen firmado (la de tinta: el acento) a lo alto;
 * trayectoria y hackatones, una línea por puesto; estudios y certificaciones; el stack. Los logros de cada puesto no caben
 * en una página del libro: viven en el CV (PDF).
 */
export default async function About({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma).about;
  const origen = ORIGEN[idioma];
  return (
    <Pagina ruta="/about" idioma={idioma} filas={4} plantilla="1.71fr 1.71fr 1fr 2.93fr">
      <Vineta c="1 / 5" f="1 / 3" altoTira="120vw" className="vineta-texto">
        <Leyenda pos="arriba-izq">{t.leyenda}</Leyenda>
        <h1 className="titulo-grande about-titulo" tabIndex={-1}>{t.titulo}</h1>
        <p className="about-titular">{TITULAR[idioma]}</p>
        <a className="caso-completo about-cv" href={idioma === "en" ? "/cv.pdf" : "/es/cv.pdf"} type="application/pdf">{t.cv} <span aria-hidden="true">↓</span></a>
        <p className="caso-fuente about-nota">{t.cvNota}</p>
        <Pose id="piensa" className="pose-about" />
      </Vineta>
      <Vineta c="5 / 8" f="1 / 5" tipo="tinta" altoTira="150vw" className="vineta-texto">
        <h2 className="caso-rotulo">{origen.etiqueta}</h2>
        <div className="about-origen">
          {origen.frases.map((bloque, i) => (
            <p key={i}>{bloque.map((l, j) => <span key={j}>{l}{j < bloque.length - 1 && " "}</span>)}</p>
          ))}
        </div>
        <p className="about-firma">{origen.firma}</p>
      </Vineta>
      <Vineta c="8 / 13" f="1 / 4" altoTira="110vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.trayectoria}</h2>
        <ol className="about-empleos about-filas">
          {EMPLEOS.map((e) => (
            <li key={e.id} data-empleo={e.id}>
              <span className="about-periodo">{periodoDe(idioma, e)}</span>
              <span className="about-rol">{e.rol[idioma]} · <strong>{e.donde}</strong></span>
            </li>
          ))}
        </ol>
        <h2 className="caso-rotulo about-segundo">{t.hackatones}</h2>
        <ul className="about-empleos about-filas">
          {HACKATONES.map((h) => (
            <li key={h.id} data-hackaton={h.id}>
              <span className="about-periodo">{mes(idioma, h.fecha)} · {h.resultado[idioma]}</span>
              <span className="about-rol"><strong>{h.nombre}</strong> · {h.evento[idioma]}</span>
            </li>
          ))}
        </ul>
      </Vineta>
      <Vineta c="8 / 13" f="4 / 5" altoTira="70vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.stack}</h2>
        <dl className="about-stack">
          {STACK.map((s) => <div key={s.grupo.en}><dt>{s.grupo[idioma]}</dt><dd>{s.items}</dd></div>)}
        </dl>
      </Vineta>
      <Vineta c="1 / 5" f="3 / 5" altoTira="60vw" className="vineta-texto">
        <h2 className="caso-rotulo">{t.estudios}</h2>
        <ul className="about-empleos">
          {ESTUDIOS.map((e) => (
            <li key={e.donde}>
              <span className="about-periodo">{mes(idioma, e.desde).replace(/^\S+ /, "")} – {mes(idioma, e.hasta).replace(/^\S+ /, "")}{e.enCurso && ` · ${t.enCurso}`}</span>
              <span className="about-rol">{e.titulo[idioma]} · <strong>{e.donde}</strong></span>
            </li>
          ))}
        </ul>
        <h2 className="caso-rotulo about-segundo">{t.certificaciones}</h2>
        <ul className="about-certs">
          {CERTIFICACIONES.map((c) => (
            <li key={c.nombre}><strong>{c.nombre}</strong> <span className="tenue">· {c.emisor} · {mes(idioma, c.fecha)}</span></li>
          ))}
        </ul>
      </Vineta>
    </Pagina>
  );
}
