import type { Metadata } from "next";
import Link from "next/link";
import { alternas, rutaEn, type Idioma } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { textos } from "@/lib/textos";
import { REDES, CORREO, VORLUNO } from "@/lib/redes";
import { JsonLd } from "@/components/JsonLd";
import { personaJsonLd } from "@/lib/persona";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: alternas(await idiomaDe(params), "/") };
}

export default async function Minima({ params }: Props) {
  const idioma = await idiomaDe(params);
  const t = textos(idioma);
  const otro: Idioma = idioma === "en" ? "es" : "en";
  return (
    <main className="minima">
      <p className="mono tenue">{t.minima.rotulo}</p>
      <h1 className="minima-nombre">José González</h1>
      <p className="minima-lead">{t.minima.lead}</p>
      <p className="minima-dibujando">{t.minima.dibujando}</p>
      <ul className="minima-redes">
        {REDES.map((r) => (
          <li key={r.id}><a href={r.href} rel="me noopener">{r.etiqueta}<span className="mono tenue"> {r.usuario}</span></a></li>
        ))}
        <li><a href={VORLUNO.href}>{VORLUNO.etiqueta}</a></li>
        <li><a href={`mailto:${CORREO}`}>{t.minima.correo}<span className="mono tenue"> {CORREO}</span></a></li>
      </ul>
      <Link className="mono minima-idioma" href={rutaEn(otro, "/")} hrefLang={otro} lang={otro} aria-label={t.idioma.etiquetaOtro}>{t.idioma.otro}</Link>
      <JsonLd datos={personaJsonLd(idioma)} />
    </main>
  );
}
