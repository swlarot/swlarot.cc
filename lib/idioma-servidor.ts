import { notFound } from "next/navigation";
import { esIdioma, type Idioma } from "./idioma";

/** El idioma de los `params` de Next (segmento [idioma]); cualquier otro valor es la 404 del libro. Solo en el servidor. */
export async function idiomaDe(params: Promise<{ idioma: string }>): Promise<Idioma> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  return idioma;
}
