import { BASE, rutaEn, type Idioma } from "./idioma";
import { REDES, CORREO, VORLUNO } from "./redes";

/*
  DATOS ESTRUCTURADOS (spec §9): ProfilePage con la Person de José. Es lo que ayuda a que Google una «José González» y
  «swlarot» con sus perfiles. Todo verificable: nombre y alias de su LinkedIn, perfiles dados por él el 29/09/2026.
*/
export function personaJsonLd(idioma: Idioma) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: BASE + rutaEn(idioma, "/"),
    inLanguage: idioma,
    mainEntity: {
      "@type": "Person",
      name: "José González",
      alternateName: ["José Luis González Montenegro", "swlarot"],
      jobTitle: "Full Stack Engineer", // el titular de su CV (13/10/2026), igual en los dos idiomas
      worksFor: { "@type": "Organization", name: "Vorluno", url: VORLUNO.href },
      address: { "@type": "PostalAddress", addressCountry: "PA" },
      email: `mailto:${CORREO}`,
      url: BASE,
      sameAs: [...REDES.map((r) => r.href), VORLUNO.href],
    },
  };
}
