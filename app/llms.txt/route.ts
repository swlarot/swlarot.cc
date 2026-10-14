import { PROYECTOS } from "@vorluno/contenido/proyectos";
import { BASE } from "@/lib/idioma";
import { CORREO, REDES } from "@/lib/redes";
import { CASOS_AUTOR } from "@/lib/casos-autor";
import { EMPLEOS, HACKATONES, TITULAR, periodoDe } from "@/lib/trayectoria";

/*
  llms.txt (spec §9, llmstxt.org): quién soy y dónde está cada cosa, para los modelos que leen la web. Se arma con las mismas
  fuentes que las páginas (nada se escribe dos veces). Estático: se genera en el build.
*/
export const dynamic = "force-static";

export function GET() {
  const proyectos = PROYECTOS.map((p) => `- [${p.titulo}](${BASE}/work/${p.slug}): ${CASOS_AUTOR[p.slug].en.linea}`).join("\n");
  const trayectoria = EMPLEOS.map((e) => `- ${e.rol.en}, ${e.donde} (${periodoDe("en", e)})`).join("\n");
  const hackatones = HACKATONES.map((h) => `- [${h.nombre}](${h.enlace}), ${h.evento.en}: ${h.resultado.en}. ${h.linea.en}`).join("\n");
  const redes = REDES.map((r) => `- [${r.etiqueta}](${r.href})`).join("\n");
  const texto = `# José González (swlarot)

> ${TITULAR.en} Panamá. Lead Engineer at Vorluno (https://vorluno.dev), the software and design studio behind Niiko and mvoom. This is the personal site: my own version of each project, the experiments, what I write, and my trajectory. Client work goes through Vorluno, not this site.

The site exists in English (root) and Spanish (/es).

## Pages
- [Cover](${BASE}/) · [Portada](${BASE}/es)
- [Work](${BASE}/work) · [Trabajo](${BASE}/es/work): six projects, end to end
- [Lab](${BASE}/lab) · [Lab](${BASE}/es/lab): pieces built for vorluno.dev, shipped and retired, with why
- [Writing](${BASE}/writing) · [Escritos](${BASE}/es/writing): articles written for Vorluno, notes on LinkedIn, engineering teardowns
- [About](${BASE}/about) · [Sobre mí](${BASE}/es/about): origin, trajectory, hackathons, education, stack, certifications
- [Contact](${BASE}/contact) · [Contacto](${BASE}/es/contact)

## Projects
${proyectos}

## Trajectory
${trayectoria}

## Hackathons
${hackatones}

CV (PDF): ${BASE}/cv.pdf · ${BASE}/es/cv.pdf

## Contact
- Email: ${CORREO}
${redes}
- For projects: https://vorluno.dev/new-project
`;
  return new Response(texto, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
