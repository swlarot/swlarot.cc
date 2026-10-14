import type { Metadata } from "next";
import { PROYECTOS } from "@vorluno/contenido/proyectos";
import type { PoseId } from "./poses.generado";
import { alternas, rutaEn, type Idioma } from "./idioma";
import { textos } from "./textos";
import { CASOS_AUTOR } from "./casos-autor";
import { CORREO } from "./redes";

/*
  LAS IMÁGENES PARA REDES (spec §9, plan 2 Task 12): una por página del libro y por proyecto, en cada idioma, de 1200×630.
  Las dibuja la plantilla /og-plantilla/<id> (solo en desarrollo) y scripts/og.ts las fotografía a public/og/<id>-<idioma>.png,
  que se commitean: producción no genera imágenes.
*/
export type OgPagina = { id: string; ruta: string; pose: PoseId };

export const OG_PAGINAS: readonly OgPagina[] = [
  { id: "portada", ruta: "/", pose: "pulgar" },
  { id: "work", ruta: "/work", pose: "cuaderno" },
  { id: "lab", ruta: "/lab", pose: "piensa" },
  { id: "writing", ruta: "/writing", pose: "lee" },
  { id: "about", ruta: "/about", pose: "piensa" },
  { id: "contact", ruta: "/contact", pose: "corazon" },
  ...PROYECTOS.map((p) => ({ id: `work-${p.slug}`, ruta: `/work/${p.slug}`, pose: "escritorio" as const })),
];

const porRuta = (ruta: string) => OG_PAGINAS.find((p) => p.ruta === ruta);
export const ogPorId = (id: string) => OG_PAGINAS.find((p) => p.id === id);

export function ogImagen(idioma: Idioma, ruta: string): string {
  const p = porRuta(ruta);
  if (!p) throw new Error(`og: la ruta ${ruta} no tiene imagen`);
  return `/og/${p.id}-${idioma}.png`;
}

/** Lo que dice cada imagen: un rótulo de leyenda, el título y una línea. */
export function ogTextos(idioma: Idioma, ruta: string): { rotulo: string; titulo: string; linea: string } {
  const t = textos(idioma);
  const proyecto = PROYECTOS.find((p) => `/work/${p.slug}` === ruta);
  if (proyecto) return { rotulo: `${t.work.titulo} · ${t.work.tipos[proyecto.tipo]}`, titulo: proyecto.titulo, linea: CASOS_AUTOR[proyecto.slug][idioma].linea };
  switch (ruta) {
    case "/": return { rotulo: t.portada.leyenda, titulo: "José González", linea: t.portada.lead };
    case "/work": return { rotulo: "swlarot", titulo: t.work.titulo, linea: t.work.leyenda };
    case "/lab": return { rotulo: t.lab.leyenda, titulo: t.lab.titulo, linea: t.lab.lead };
    case "/writing": return { rotulo: t.writing.leyenda, titulo: t.writing.titulo, linea: t.writing.lead };
    case "/about": return { rotulo: t.about.leyenda, titulo: t.about.titulo, linea: t.meta.descripcion };
    case "/contact": return { rotulo: t.contacto.leyenda, titulo: t.contacto.titulo, linea: `${CORREO} · @swlarot` };
  }
  throw new Error(`og: sin textos para ${ruta}`);
}

/**
 * La metadata de una página: título, descripción, canónica y hreflang, Open Graph con su imagen y la tarjeta grande de X.
 * Next no fusiona `openGraph` con el del layout (lo reemplaza): por eso va completo aquí.
 */
export function metaDe(idioma: Idioma, ruta: string, { titulo, descripcion }: { titulo?: string; descripcion: string }): Metadata {
  const t = textos(idioma);
  const completo = titulo ? `${titulo} — swlarot` : t.meta.titulo;
  const imagen = { url: ogImagen(idioma, ruta), width: 1200, height: 630, alt: ogTextos(idioma, ruta).titulo };
  return {
    ...(titulo ? { title: titulo } : {}),
    description: descripcion,
    alternates: alternas(idioma, ruta),
    openGraph: {
      type: ruta === "/" ? "profile" : "website", locale: idioma === "en" ? "en_US" : "es_PA", siteName: "swlarot",
      url: rutaEn(idioma, ruta), title: completo, description: descripcion, images: [imagen],
    },
    twitter: { card: "summary_large_image", creator: "@swlarot", title: completo, description: descripcion, images: [imagen.url] },
  };
}
