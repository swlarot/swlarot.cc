import type { MetadataRoute } from "next";
import { TODAS } from "@/lib/libro";
import { BASE, IDIOMAS, rutaEn } from "@/lib/idioma";

/** Cada página del libro y cada proyecto, en los dos idiomas, con sus alternas (hreflang en el sitemap). */
export default function sitemap(): MetadataRoute.Sitemap {
  return TODAS.flatMap((p) =>
    IDIOMAS.map((idioma) => ({
      url: BASE + rutaEn(idioma, p.ruta),
      alternates: { languages: { en: BASE + rutaEn("en", p.ruta), es: BASE + rutaEn("es", p.ruta), "x-default": BASE + rutaEn("en", p.ruta) } },
      priority: p.ruta === "/" ? 1 : p.ruta.startsWith("/work/") ? 0.6 : 0.8,
    })),
  );
}
