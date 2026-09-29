import type { Textos } from "./en";

/* El copy en español: neutro, jamás voseo (regla global de Jose). Mismas claves que en.ts (el tipo lo exige). */
export const es: Textos = {
  meta: {
    titulo: "José González — swlarot",
    descripcion: "José González (swlarot): fundador e ingeniero principal de Vorluno. Software, WebGL y los sistemas que hay debajo, hechos desde Panamá.",
  },
  minima: {
    rotulo: "Swlarot · Panamá",
    lead: "Fundador e ingeniero principal de Vorluno. Construyo todo, desde el libro mayor en la base de datos hasta el último fotograma en pantalla.",
    dibujando: "El libro completo se está dibujando. Mientras tanto:",
    correo: "Correo",
  },
  noEncontrada: { titulo: "Esta página no está en el libro.", volver: "Volver a la portada" },
  idioma: { otro: "English", etiquetaOtro: "Read in English" },
};
