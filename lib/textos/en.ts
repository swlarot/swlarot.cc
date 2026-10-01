/* El copy en inglés (spec §8). Es PROPUESTA: Jose lo aprueba en pantalla. Primera persona de autor, sin buzzwords. */
export const en = {
  meta: {
    titulo: "José González — swlarot",
    descripcion: "José González (swlarot): founder and lead engineer at Vorluno. Software, WebGL and the systems underneath, built from Panamá.",
  },
  nav: { marca: "swlarot, cover", etiqueta: "Sections", work: "Work", lab: "Lab", writing: "Writing", about: "About", pagina: "p." },
  portada: {
    leyenda: "Swlarot. Founder of Vorluno. Panamá.",
    lead: "I build the whole thing, from the ledger in the database to the last frame on screen.",
    work: "Work: six projects, end to end",
    about: "About: the long version",
    labLinea: "Experiments that never made it into Vorluno",
    lab: "Lab",
  },
  libro: { siguiente: "Next page" },
  work: {
    titulo: "Work",
    leyenda: "Six projects, end to end.",
    abrir: "open the case on vorluno.dev",
    tipos: { "client website": "Client website", product: "Product", "our website": "Our website", "our previous site": "Our previous site" },
  },
  entrada: { pregunta: "With sound or without?", con: "With sound", sin: "Silent", nota: "You can change it anytime, top right." },
  sonido: { etiqueta: "Sound", encendido: "on", apagado: "off" },
  noEncontrada: { titulo: "This page isn't in the book.", volver: "Back to the cover" },
  idioma: { otro: "Español", etiquetaOtro: "Leer en español" },
};
export type Textos = typeof en;
