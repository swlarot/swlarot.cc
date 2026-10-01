import type { Metadata } from "next";
import type { ReactNode } from "react";
import { archivo, geistMono } from "../fonts";
import "../globals.css";
import { IDIOMAS, BASE, alternas } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { textos } from "@/lib/textos";
import { SonidoGlobal } from "@/components/sonido/SonidoGlobal";

type Params = { params: Promise<{ idioma: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return IDIOMAS.map((idioma) => ({ idioma }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const idioma = await idiomaDe(params);
  const t = textos(idioma);
  return {
    metadataBase: new URL(BASE),
    title: { default: t.meta.titulo, template: "%s — swlarot" },
    description: t.meta.descripcion,
    alternates: alternas(idioma, "/"),
    openGraph: { type: "profile", locale: idioma === "en" ? "en_US" : "es_PA", siteName: "swlarot", title: t.meta.titulo, description: t.meta.descripcion },
  };
}

export default async function RaizIdioma({ children, params }: Params & { children: ReactNode }) {
  const idioma = await idiomaDe(params);
  return (
    <html lang={idioma} className={`${archivo.variable} ${geistMono.variable}`}>
      <body>
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
          {/* dos tintas: la luminancia de la captura, repartida entre la tinta #15130F y el papel #F5F1E9 */}
          <filter id="dos-tintas" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.0824 0.9608" />
              <feFuncG type="table" tableValues="0.0745 0.9451" />
              <feFuncB type="table" tableValues="0.0588 0.9137" />
            </feComponentTransfer>
          </filter>
        </svg>
        {children}
        <SonidoGlobal />
      </body>
    </html>
  );
}
