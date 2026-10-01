import type { Idioma } from "./idioma";

/* Las cifras medidas vienen de packages/contenido con su etiqueta en inglés; aquí, su versión en español. Los valores no
   se tocan (Panamá usa el punto decimal: «2.8 s», «$58.46»). */
export const ETIQUETAS_ES: Record<string, string> = {
  "Lighthouse performance (mobile)": "Rendimiento Lighthouse (móvil)",
  Accessibility: "Accesibilidad",
  LCP: "LCP",
  CLS: "CLS",
  "RLS policies in production": "Políticas RLS en producción",
  "ACL rules": "Reglas ACL",
  Tests: "Tests",
  ADRs: "ADRs (decisiones de arquitectura)",
  "End-to-end probes": "Sondas de punta a punta",
  "Median quote": "Cotización mediana",
  "Cost per analysis": "Coste por análisis",
  "Frame rate (stack, tunnel, rooms)": "Fotogramas por segundo (pila, túnel, salas)",
  "Cursor latency": "Latencia del cursor",
};

export const etiquetaMedida = (idioma: Idioma, etiqueta: string): string => (idioma === "es" ? ETIQUETAS_ES[etiqueta] ?? etiqueta : etiqueta);
