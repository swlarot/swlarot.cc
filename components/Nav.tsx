import Link from "next/link";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { PAGINAS, capituloDe, numeroDe, siguiente, anterior } from "@/lib/libro";
import { textos } from "@/lib/textos";
import { InterruptorSonido } from "./sonido/InterruptorSonido";
import { MARCA } from "@/lib/marca.generado";

const ENLACES = [["work", "/work"], ["lab", "/lab"], ["writing", "/writing"], ["about", "/about"], ["contact", "/contact"]] as const;
const dos = (n: number) => String(n).padStart(2, "0");

/**
 * La nav del libro (spec §3): la marca SW (arte/marca), las secciones (la del capítulo actual marcada, también desde un proyecto), y a la
 * derecha el sumario —«p. 03 / 06», un <details> que funciona sin JavaScript—, anterior/siguiente, el otro idioma y el sonido.
 */
export function Nav({ ruta, idioma }: { ruta?: string; idioma: Idioma }) {
  const t = textos(idioma);
  const otro: Idioma = idioma === "en" ? "es" : "en";
  const n = ruta ? numeroDe(ruta) : 0;
  const capitulo = ruta ? capituloDe(ruta) : null;
  const ant = ruta ? anterior(ruta) : null, sig = ruta ? siguiente(ruta) : null;
  const titulo = (r: string) => {
    const id = PAGINAS.find((p) => p.ruta === r)?.id;
    return id === "portada" ? t.nav.portada : t.nav[id as (typeof ENLACES)[number][0]];
  };
  return (
    <header className="nav">
      <Link className="nav-marca" href={rutaEn(idioma, "/")} aria-label={t.nav.marca}>
        {/* la marca en trazados (arte/marca/sw-ancho.svg): no cambia de forma mientras carga la fuente */}
        <svg viewBox={MARCA.viewBox} aria-hidden="true" focusable="false">
          <g transform={MARCA.grupo}>{MARCA.caminos.map((c, i) => <path key={i} d={c.d} transform={c.transform ?? undefined} />)}</g>
        </svg>
      </Link>
      <nav aria-label={t.nav.etiqueta}>
        <ul className="nav-enlaces mono">
          {ENLACES.map(([clave, r]) => (
            <li key={clave}>
              <Link href={rutaEn(idioma, r)} aria-current={ruta === r ? "page" : capitulo === r ? "true" : undefined}>{t.nav[clave]}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-lado mono">
        {n > 0 && (
          <span className="nav-paginas">
            {ant ? <Link href={rutaEn(idioma, ant.ruta)} rel="prev" aria-label={t.nav.anterior}>‹</Link> : <span className="tenue" aria-hidden="true">‹</span>}
            <details className="sumario">
              <summary aria-label={`${t.nav.sumario}: ${t.nav.pagina} ${dos(n)} / ${dos(PAGINAS.length)}`}>{t.nav.pagina} {dos(n)} / {dos(PAGINAS.length)}</summary>
              <ol>
                {PAGINAS.map((p, i) => (
                  <li key={p.id}>
                    <Link href={rutaEn(idioma, p.ruta)} aria-current={capitulo === p.ruta ? "page" : undefined}><span className="tenue">{dos(i + 1)}</span> {titulo(p.ruta)}</Link>
                  </li>
                ))}
              </ol>
            </details>
            {sig ? <Link href={rutaEn(idioma, sig.ruta)} rel="next" aria-label={t.nav.siguiente}>›</Link> : <span className="tenue" aria-hidden="true">›</span>}
          </span>
        )}
        <Link href={rutaEn(otro, ruta ?? "/")} hrefLang={otro} lang={otro} aria-label={t.idioma.etiquetaOtro}>{t.idioma.otro}</Link>
        <InterruptorSonido idioma={idioma} />
      </div>
    </header>
  );
}
