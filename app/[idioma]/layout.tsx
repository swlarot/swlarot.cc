import type { Metadata } from "next";
import type { ReactNode } from "react";
import { archivo, geistMono } from "../fonts";
import "../globals.css";
import { IDIOMAS, BASE, alternas } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { textos } from "@/lib/textos";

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
      <body>{children}</body>
    </html>
  );
}
