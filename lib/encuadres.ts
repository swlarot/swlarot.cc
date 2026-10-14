/*
  EL ENCUADRE DE CADA CAPTURA EN /work (escritorio). Las celdas de la rejilla son casi cuadradas o más altas que anchas
  (≈ 290×300 a 1280×720, 330×390 a 1440×900) y los pósters, capturas de 1440×900: con `cover` cada sitio se veía al 33 %
  y recortado por los lados, con su titular ilegible (Jose 13/10/2026: «se ve pequeño»).
  Ahora cada celda enseña `ancho` (fracción del ancho del póster: 0,45 = 648 de sus 1440 px) alrededor de su titular, sea
  cual sea la forma de la celda; `x` e `y` (0–1) dicen dónde cae la ventana, como un object-position. Medido sobre los
  pósters de vorluno.dev el 13/10/2026. En la tira (teléfonos) la celda es apaisada y el póster se lee entero: allí no se
  aplica (globals.css).
*/
export type Encuadre = { x: number; y: number; ancho: number };

export const ENCUADRES: Record<string, Encuadre> = {
  abogados: { x: 0.5, y: 0.4, ancho: 0.45 }, // «Excelencia Legal con Tradición» (x 440–1000 del póster), centrado
  gruposoluciones: { x: 0.19, y: 0.45, ancho: 0.42 }, // «Tu mejor préstamo, sin pelear con los bancos.» (x 176–700)
  niiko: { x: 0.04, y: 0.35, ancho: 0.46 }, // «Your business runs on WhatsApp…» (x 50–650)
  vorluno: { x: 0.06, y: 0.5, ancho: 0.44 }, // la ventana «Software, built with intent.» (x 80–650)
  mvoom: { x: 0.84, y: 0.35, ancho: 0.42 }, // «Motion, taken apart…» (x 724–1272)
  devcraft: { x: 0.5, y: 0.4, ancho: 0.44 }, // la pila de pantallas sobre «DevCraft Agency» (x 400–1040)
};
