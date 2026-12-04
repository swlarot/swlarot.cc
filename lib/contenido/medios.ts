/*
  DÓNDE VIVEN LOS VÍDEOS Y PÓSTERS (spec swlarot §8): en vorluno.dev (94 MB en apps/site/public/video). Los datos guardan
  rutas relativas («/video/casos/niiko.jpg»); vorluno.dev las sirve tal cual y los demás sitios las piden absolutas.
*/
export const ORIGEN_MEDIOS = "https://vorluno.dev";
export const absoluto = (ruta: string): string => (/^https?:\/\//.test(ruta) ? ruta : ORIGEN_MEDIOS + ruta);
