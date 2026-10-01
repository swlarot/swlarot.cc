import Link from "next/link";
import { rutaEn, type Idioma } from "@/lib/idioma";
import { numeroDe } from "@/lib/libro";
import { textos } from "@/lib/textos";
import { InterruptorSonido } from "./sonido/InterruptorSonido";

const ENLACES = [["work", "/work"], ["lab", "/lab"], ["writing", "/writing"], ["about", "/about"]] as const;

/** La nav del libro: la marca (provisional hasta la fase 1), las secciones, el número de página y el otro idioma. */
export function Nav({ ruta, idioma }: { ruta?: string; idioma: Idioma }) {
  const t = textos(idioma);
  const otro: Idioma = idioma === "en" ? "es" : "en";
  const n = ruta ? numeroDe(ruta) : 0;
  return (
    <header className="nav">
      <Link className="nav-marca" href={rutaEn(idioma, "/")} aria-label={t.nav.marca}>SW</Link>
      <nav aria-label={t.nav.etiqueta}>
        <ul className="nav-enlaces mono">
          {ENLACES.map(([clave, r]) => (
            <li key={clave}><Link href={rutaEn(idioma, r)} aria-current={ruta === r ? "page" : undefined}>{t.nav[clave]}</Link></li>
          ))}
        </ul>
      </nav>
      <div className="nav-lado mono">
        {n > 0 && <span className="tenue">{t.nav.pagina} {String(n).padStart(2, "0")}</span>}
        <Link href={rutaEn(otro, ruta ?? "/")} hrefLang={otro} lang={otro} aria-label={t.idioma.etiquetaOtro}>{t.idioma.otro}</Link>
        <InterruptorSonido idioma={idioma} />
      </div>
    </header>
  );
}
