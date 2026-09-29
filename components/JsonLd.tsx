/** JSON-LD en el HTML del servidor; `<` escapado para que ningún texto cierre el script. */
export function JsonLd({ datos }: { datos: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}
