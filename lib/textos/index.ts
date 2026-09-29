import { en, type Textos } from "./en";
import { es } from "./es";
import type { Idioma } from "../idioma";

export type { Textos };
export const TEXTOS: Record<Idioma, Textos> = { en, es };
export const textos = (idioma: Idioma): Textos => TEXTOS[idioma];
