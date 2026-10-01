import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pose } from "@/components/Pose";
import { IDIOMAS } from "@/lib/idioma";
import { idiomaDe } from "@/lib/idioma-servidor";
import { OG_PAGINAS, ogPorId, ogTextos } from "@/lib/og";
import { MARCA } from "@/lib/marca.generado";

type Props = { params: Promise<{ idioma: string; id: string }> };

/** Solo en desarrollo: scripts/og.ts fotografía estas plantillas. En producción no se genera ninguna (404). */
export const dynamicParams = false;
export function generateStaticParams() {
  if (process.env.NODE_ENV !== "development") return [];
  return IDIOMAS.flatMap((idioma) => OG_PAGINAS.map((p) => ({ idioma, id: p.id })));
}
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** La imagen para redes de una página (1200×630): una viñeta del libro con su rótulo, su título, su línea y su pose. */
export default async function PlantillaOg({ params }: Props) {
  const idioma = await idiomaDe(params);
  const p = ogPorId((await params).id);
  if (!p) notFound();
  const t = ogTextos(idioma, p.ruta);
  return (
    <div className="og" data-og={p.id}>
      <div className="og-vineta">
        <p className="leyenda og-rotulo">{t.rotulo}</p>
        <h1 className="og-titulo" style={{ fontSize: Math.max(60, Math.min(108, Math.floor((108 * 12) / t.titulo.length))) }}>{t.titulo.split(".").map((trozo, i) => (i === 0 ? trozo : <span key={i}><wbr />.{trozo}</span>))}</h1>
        <p className="og-linea">{t.linea}</p>
        <Pose id={p.pose} className={`og-pose og-pose-${p.pose}`} />
        <p className="og-pie">
          <svg viewBox={MARCA.viewBox} aria-hidden="true"><g transform={MARCA.grupo}>{MARCA.caminos.map((c, i) => <path key={i} d={c.d} transform={c.transform ?? undefined} />)}</g></svg>
          <span>swlarot.cc</span>
        </p>
      </div>
    </div>
  );
}
