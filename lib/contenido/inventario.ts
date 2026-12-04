import inventario from "./inventario.json";

/*
  EL INVENTARIO PÚBLICO DE VORLUNO (repos de GitHub, paquetes de npm y PyPI), leído de las fuentes reales por
  `apps/developers/scripts/inventario.ts` y guardado aquí como snapshot (el build nunca depende de la red). Desde el 01/10/2026 vive en
  packages/contenido: lo leen developers.vorluno.dev y swlarot.cc (/writing). Solo datos y tipos; agrupar y colorear es de cada app.
*/
export type Repo = { nombre: string; url: string; descripcion: string; estrellas: number; lenguaje: string | null; actualizado: string; temas: string[]; archivado: boolean; licencia: string | null; proyecto: string; titulo: string; tesis: string; resumen: string; readme: string };
export type Paquete = { registro: "npm" | "pypi"; nombre: string; version: string; descripcion: string; descargasMes: number | null; url: string; repo: string | null; proyecto: string; publicado: string | null };
export type Inventario = { asOf: string; fuente: "live" | "fallback"; repos: Repo[]; paquetes: Paquete[] };

export const INVENTARIO = inventario as Inventario;
