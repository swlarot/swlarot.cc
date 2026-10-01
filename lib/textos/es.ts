import type { Textos } from "./en";

/* El copy en español: neutro, jamás voseo (regla global de Jose). Mismas claves que en.ts (el tipo lo exige). */
export const es: Textos = {
  meta: {
    titulo: "José González — swlarot",
    descripcion: "José González (swlarot): fundador e ingeniero principal de Vorluno. Software, WebGL y los sistemas que hay debajo, hechos desde Panamá.",
  },
  nav: { marca: "swlarot, portada", etiqueta: "Secciones", work: "Trabajo", lab: "Lab", writing: "Escritos", about: "Sobre mí", pagina: "p." },
  portada: {
    leyenda: "Swlarot. Fundador de Vorluno. Panamá.",
    lead: "Construyo todo, desde el libro mayor en la base de datos hasta el último fotograma en pantalla.",
    work: "Trabajo: seis proyectos, de punta a punta",
    about: "Sobre mí: la versión larga",
    labLinea: "Experimentos que nunca llegaron a Vorluno",
    lab: "Lab",
  },
  libro: { siguiente: "Página siguiente" },
  work: {
    titulo: "Trabajo",
    leyenda: "Seis proyectos, de punta a punta.",
    abrir: "abrir el caso en vorluno.dev",
    tipos: { "client website": "Sitio de cliente", product: "Producto", "our website": "Nuestro sitio", "our previous site": "Nuestro sitio anterior" },
  },
  entrada: { pregunta: "¿Con sonido o sin sonido?", con: "Con sonido", sin: "En silencio", nota: "Puedes cambiarlo cuando quieras, arriba a la derecha." },
  sonido: { etiqueta: "Sonido", encendido: "sí", apagado: "no" },
  noEncontrada: { titulo: "Esta página no está en el libro.", volver: "Volver a la portada" },
  idioma: { otro: "English", etiquetaOtro: "Read in English" },
};
