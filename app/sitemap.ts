import type { MetadataRoute } from "next";
import { PAGINAS } from "@/lib/libro";
import { BASE, IDIOMAS, rutaEn } from "@/lib/idioma";

/** Cada página del libro en los dos idiomas, cada una con su alterna (hreflang en el sitemap). */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.flatMap((p) =>
    IDIOMAS.map((idioma) => ({
      url: BASE + rutaEn(idioma, p.ruta),
      alternates: { languages: { en: BASE + rutaEn("en", p.ruta), es: BASE + rutaEn("es", p.ruta) } },
      priority: p.ruta === "/" ? 1 : 0.8,
    })),
  );
}
