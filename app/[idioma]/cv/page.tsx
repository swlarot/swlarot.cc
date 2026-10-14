import type { Metadata } from "next";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { idiomaDe } from "@/lib/idioma-servidor";
import { BASE } from "@/lib/idioma";
import { CORREO, REDES } from "@/lib/redes";
import { cuandoEn } from "@/lib/fechas";
import { CASOS_AUTOR } from "@/lib/casos-autor";
import { EMPLEOS, ESTUDIOS, CERTIFICACIONES, HACKATONES, STACK, TITULAR, RESUMEN, mes, periodoDe } from "@/lib/trayectoria";
import { textos } from "@/lib/textos";

type Props = { params: Promise<{ idioma: string }> };

/** La ruta imprimible no es una página del libro: no se indexa (el PDF sí se enlaza desde About). */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  return { title: `CV — José González`, robots: { index: false, follow: false } };
}

const ROTULOS = {
  en: { resumen: "Profile", experiencia: "Experience", hackatones: "Hackathons", proyectos: "Selected work", stack: "Stack", estudios: "Education", certificaciones: "Certifications", enCurso: "in progress" },
  es: { resumen: "Perfil", experiencia: "Experiencia", hackatones: "Hackatones", proyectos: "Trabajo seleccionado", stack: "Stack", estudios: "Estudios", certificaciones: "Certificaciones", enCurso: "en curso" },
} as const;

/**
 * El CV (spec §10): A4, papel y tinta, una sola fuente con About (lib/trayectoria.ts). Desde el 13/10/2026 el PDF publicado
 * es el de Jose (public/cv.pdf); esta ruta queda como vista previa, que `scripts/cv.ts` imprime a tmp/cv/. Sin nav ni
 * sonido: es un documento.
 */
export default async function Cv({ params }: Props) {
  const idioma = await idiomaDe(params);
  const r = ROTULOS[idioma];
  const tipos = textos(idioma).work.tipos;
  const linkedin = REDES.find((x) => x.id === "linkedin")!;
  const github = REDES.find((x) => x.id === "github")!;
  return (
    <main className="cv">
      <header className="cv-cabeza">
        <h1>José González</h1>
        <p className="cv-titular">{TITULAR[idioma]}</p>
        <p className="cv-contacto">
          <a href={`mailto:${CORREO}`}>{CORREO}</a> · <a href={BASE}>swlarot.cc</a> · <a href={github.href}>github.com/swlarot</a> · <a href={linkedin.href}>LinkedIn</a> · Panamá
        </p>
      </header>
      <section>
        <h2>{r.resumen}</h2>
        {RESUMEN[idioma].map((p) => <p key={p.slice(0, 20)} className="cv-parrafo">{p}</p>)}
      </section>
      <section>
        <h2>{r.experiencia}</h2>
        {EMPLEOS.map((e) => (
          <article key={e.id} className="cv-empleo">
            <p className="cv-linea"><strong>{e.rol[idioma]} · {e.donde}</strong><span>{periodoDe(idioma, e)}</span></p>
            <p className="cv-modalidad">{e.modalidad[idioma]}</p>
            <ul>{e.logros[idioma].map((l) => <li key={l.slice(0, 24)}>{l}</li>)}</ul>
          </article>
        ))}
      </section>
      <section>
        <h2>{r.hackatones}</h2>
        <ul className="cv-simple">
          {HACKATONES.map((h) => <li key={h.id}><strong>{h.nombre}</strong> · {h.evento[idioma]} <span className="cv-tenue">· {h.resultado[idioma]} · {mes(idioma, h.fecha)}</span> — {h.linea[idioma]}</li>)}
        </ul>
      </section>
      <section>
        <h2>{r.proyectos}</h2>
        <ul className="cv-proyectos">
          {PROYECTOS.map((p) => (
            <li key={p.slug}>
              <strong>{p.titulo}</strong> <span className="cv-tenue">· {tipos[p.tipo]} · {cuandoEn(idioma, p.cuando)}</span> — {CASOS_AUTOR[p.slug][idioma].linea}
              {" "}<a href={`${BASE}${idioma === "en" ? "" : "/es"}/work/${p.slug}`}>swlarot.cc/{idioma === "en" ? "" : "es/"}work/{p.slug}</a>
            </li>
          ))}
        </ul>
      </section>
      <div className="cv-columnas">
        <section>
          <h2>{r.stack}</h2>
          <dl className="cv-stack">{STACK.map((s) => <div key={s.grupo.en}><dt>{s.grupo[idioma]}</dt><dd>{s.items}</dd></div>)}</dl>
        </section>
        <section>
          <h2>{r.estudios}</h2>
          <ul className="cv-simple">
            {ESTUDIOS.map((e) => <li key={e.donde}><strong>{e.titulo[idioma]}</strong> · {e.donde} <span className="cv-tenue">· {mes(idioma, e.desde)} – {mes(idioma, e.hasta)}{e.enCurso && ` (${r.enCurso})`}</span></li>)}
          </ul>
          <h2>{r.certificaciones}</h2>
          <ul className="cv-simple">
            {CERTIFICACIONES.map((c) => <li key={c.nombre}><strong>{c.nombre}</strong> · {c.emisor} <span className="cv-tenue">· {mes(idioma, c.fecha)}{c.credencial && ` · ID ${c.credencial}`}</span></li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
