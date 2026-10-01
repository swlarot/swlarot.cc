import type { Idioma } from "./idioma";

/*
  LA TRAYECTORIA DE JOSE (spec §10, About y CV): de su LinkedIn, leído completo con su sesión el 29/09/2026 a petición suya
  (copia local: Downloads/«José Luis González Montenegro _ LinkedIn.html»). El español es el suyo, tal cual; el inglés es
  mi traducción (Jose 29/09: «tradúcelo tú»). Una sola fuente: About y el CV en PDF leen de aquí.
  Fuera a propósito: el correo que LinkedIn muestra como empresa en el empleo de Ancernet y la dirección de Cáceres López.
*/
type Texto = Record<Idioma, string>;
export type Empleo = { id: string; desde: string; hasta: string | null; rol: Texto; donde: string; modalidad: Texto; logros: Record<Idioma, readonly string[]> };
export type Certificacion = { nombre: string; emisor: string; fecha: string; credencial?: string };
export type Estudio = { donde: string; titulo: Texto; desde: string; hasta: string; enCurso: boolean };

export const TITULAR: Texto = {
  en: "Staff / Senior Full Stack Software Engineer · Distributed Systems & Web Engineering · Founder of Vorluno",
  es: "Staff / Senior Full Stack Software Engineer · Sistemas distribuidos e ingeniería web · Fundador de Vorluno",
};

export const EMPLEOS: readonly Empleo[] = [
  {
    id: "vorluno", desde: "2025-12", hasta: null, donde: "Vorluno",
    rol: { en: "Lead Architect & Software Studio Founder", es: "Lead Architect & Software Studio Founder" },
    modalidad: { en: "Self-employed · Panamá, hybrid", es: "Autónomo · Panamá, híbrido" },
    logros: {
      es: [
        "Dirección técnica de una firma boutique de ingeniería de producto y software avanzado, aplicando compuertas de rendimiento (performance gates) en pipelines de CI/CD.",
        "Autor y mantenedor de 31 repositorios públicos y 8 paquetes npm (@vorluno/niiko-sdk, @mvoom/sdk, @vorluno/ratchet), con tipado estricto en TypeScript y Python.",
        "Desarrollo de servidores MCP dedicados e infraestructura de agentes autónomos con permisos basados en capacidades y aprobación humana obligatoria en transacciones críticas.",
        "Construcción de interfaces reactivas y motores de renderizado con aceleración GPU (WebGL), alcanzando 60 fps constantes con accesibilidad y SEO optimizados.",
      ],
      en: [
        "Technical direction of a boutique product-engineering and advanced-software firm, with performance gates in the CI/CD pipelines.",
        "Author and maintainer of 31 public repositories and 8 npm packages (@vorluno/niiko-sdk, @mvoom/sdk, @vorluno/ratchet), strictly typed in TypeScript and Python.",
        "Dedicated MCP servers and autonomous-agent infrastructure with capability-based permissions and mandatory human approval on critical transactions.",
        "Reactive interfaces and GPU-accelerated rendering engines (WebGL) holding a steady 60 fps, with accessibility and SEO done properly.",
      ],
    },
  },
  {
    id: "oruslabs", desde: "2026-07", hasta: "2026-09", donde: "OrusLabs.ai",
    rol: { en: "Software Engineer", es: "Ingeniero de software" },
    modalidad: { en: "Full-time · Panamá, hybrid", es: "Jornada completa · Panamá, híbrido" },
    logros: {
      es: [
        "Arquitectura y desarrollo de agente autónomo para creación de piezas publicitarias y gestión de campañas.",
        "Diseño e implementación del motor backend de cobros automáticos para cobros recurrentes y conciliación de cuentas por cobrar con ejecución idempotente.",
      ],
      en: [
        "Architecture and development of an autonomous agent that creates ad pieces and manages campaigns.",
        "Design and implementation of the backend engine for automatic charges: recurring billing and accounts-receivable reconciliation, with idempotent execution.",
      ],
    },
  },
  {
    id: "urbis", desde: "2026-04", hasta: "2026-07", donde: "Grupo Urbis S.A.",
    rol: { en: "Software Engineer", es: "Ingeniero de software" },
    modalidad: { en: "Full-time · Panamá, hybrid", es: "Jornada completa · Panamá, híbrido" },
    logros: {
      es: [
        "Desarrollo del sistema de reservas inmobiliarias y asignación de lotes residenciales, estructurando el flujo comercial desde la entrevista vendedor-cliente hasta el cierre.",
        "Integración transaccional con la API de QuickBooks para sincronización automática e inmediata de pagos iniciales y emisión directa de facturas y cobros.",
        "Construcción del software corporativo de Recursos Humanos (gestión de personal y expedientes) con motor automatizado de generación documental para contratos laborales, cartas de trabajo y certificaciones en PDF.",
      ],
      en: [
        "The real-estate reservation and residential lot-allocation system, structuring the sales flow from the first seller–client interview to closing.",
        "Transactional integration with the QuickBooks API: down payments synced automatically and immediately, with invoices and charges issued directly.",
        "The company's human-resources software (staff and records) with an automated document engine for employment contracts, work letters and certifications in PDF.",
      ],
    },
  },
  {
    id: "ancernet", desde: "2025-10", hasta: "2026-03", donde: "Ancernet",
    rol: { en: "Software Engineer", es: "Ingeniero de software" },
    modalidad: { en: "Freelance · Panamá, hybrid", es: "Profesional independiente · Panamá, híbrido" },
    logros: {
      es: [
        "Optimización y desarrollo del motor de reportería financiera y contable (DevExpress) para emisión masiva de recibos, nóminas y estados de cuenta corporativos.",
        "Implementación en C# de reglas de negocio y lógica fiscal adaptadas a las normativas de la DGI y de la Caja de Seguro Social (CSS) de Panamá.",
        "Depuración y resolución de incidentes críticos en bases de datos relacionales, eliminando cuellos de botella de concurrencia y consultas SQL pesadas en producción.",
      ],
      en: [
        "Optimization and development of the financial and accounting reporting engine (DevExpress) for bulk receipts, payrolls and corporate statements.",
        "Business rules and tax logic in C#, adapted to the regulations of Panamá's DGI and Social Security Fund (CSS).",
        "Debugging and resolving critical incidents in relational databases, removing concurrency bottlenecks and heavy SQL queries in production.",
      ],
    },
  },
  {
    id: "caceres", desde: "2024-01", hasta: "2025-12", donde: "Cáceres López Auditores",
    rol: { en: "Full-stack Developer", es: "Programador full stack" },
    modalidad: { en: "Part-time · remote", es: "Jornada parcial · en remoto" },
    logros: {
      es: [
        "Diseño y puesta en producción de la plataforma de auditoría y formularios KYC para cumplimiento normativo y debida diligencia de clientes (React, TypeScript y ASP.NET Core).",
        "Creación de pipelines de conciliación bancaria automatizada, reduciendo los tiempos de cierre fiscal mensual e ITBMS de 3 días a menos de 24 horas.",
        "Securización y configuración de la infraestructura interna de servidores y redes mediante OpenWrt/LuCI y SSH, reduciendo incidentes de caídas de servicio en un 85%.",
      ],
      en: [
        "Design and production launch of the audit platform and KYC forms for regulatory compliance and client due diligence (React, TypeScript and ASP.NET Core).",
        "Automated bank-reconciliation pipelines, cutting the monthly tax and ITBMS close from 3 days to under 24 hours.",
        "Hardening and configuration of the internal server and network infrastructure with OpenWrt/LuCI and SSH, cutting service-outage incidents by 85%.",
      ],
    },
  },
];

export const ESTUDIOS: readonly Estudio[] = [
  { donde: "Universidad Interamericana de Panamá", titulo: { en: "Software Development Engineering", es: "Ingeniería en Desarrollo de Software" }, desde: "2025-03", hasta: "2029-01", enCurso: true },
  { donde: "Colegio ICED Panamá", titulo: { en: "High-school diploma, Computer Programming", es: "Bachillerato en Programación de Computadoras" }, desde: "2019-01", hasta: "2023-12", enCurso: false },
];

/** Las cuatro técnicas (spec §11, valor por defecto); las de hoja de cálculo y fundamentos quedan en LinkedIn. */
export const CERTIFICACIONES: readonly Certificacion[] = [
  { nombre: "Claude Code in Action", emisor: "Anthropic", fecha: "2026-03", credencial: "yy9zwdmgyg3x" },
  { nombre: ".NET Avanzado", emisor: "LinkedIn", fecha: "2026-03" },
  { nombre: "AI for App Building", emisor: "Google", fecha: "2026-02", credencial: "TVKAZUXURA2T" },
  { nombre: "Google AI", emisor: "Google", fecha: "2026-01", credencial: "RHUGH0D1ZAPN" },
];

/** El stack, como lo declara su LinkedIn («Acerca de», 29/09/2026). C#/.NET incluido (spec §11). */
export const STACK: readonly { grupo: Texto; items: string }[] = [
  { grupo: { en: "Backend & runtimes", es: "Backend y runtimes" }, items: "C#, .NET 9 / ASP.NET Core, TypeScript, Python, Node.js, Bun" },
  { grupo: { en: "Architecture & data", es: "Arquitectura y datos" }, items: "Clean Architecture, DDD, PostgreSQL multi-tenant (RLS), Entity Framework Core 9, Prisma" },
  { grupo: { en: "Frontend & performance", es: "Frontend y rendimiento" }, items: "React 19, Next.js, Tailwind v4, WebGL, 60 fps, Core Web Vitals" },
  { grupo: { en: "Agents & automation", es: "Agentes y automatización" }, items: "Model Context Protocol (MCP), capability-governed LLM tool calling" },
];

const MESES: Record<Idioma, readonly string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  es: ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."],
};
/** «2025-12» → «Dec 2025» / «dic. 2025»; sin fecha de fin → «present» / «actualidad». */
export function mes(idioma: Idioma, aaaamm: string | null): string {
  if (!aaaamm) return idioma === "en" ? "present" : "actualidad";
  const [a, m] = aaaamm.split("-").map(Number);
  return `${MESES[idioma][m - 1]} ${a}`;
}
export const periodo = (idioma: Idioma, desde: string, hasta: string | null) => `${mes(idioma, desde)} – ${mes(idioma, hasta)}`;

/** El resumen del CV: su «Acerca de» de LinkedIn (29/09/2026); el español tal cual, el inglés traducido. */
export const RESUMEN: Record<Idioma, readonly string[]> = {
  es: [
    "Ingeniero de Software Senior especializado en arquitectura de sistemas distribuidos, micro-núcleos modulares e ingeniería web de alto rendimiento. Con amplia trayectoria liderando el ciclo completo de plataformas B2B y SaaS multi-tenant en producción, priorizando integridad transaccional, aislamiento estricto de datos y solidez estructural en el backend.",
    "Especialista en el diseño de núcleos financieros con C#, .NET 9, PostgreSQL y TypeScript/React: implementando ledgers de doble partida con balance forzado a nivel de base de datos, más de 150 políticas RLS en producción y suites de pruebas automatizadas con más de 1,800 tests (xUnit/Playwright). Creador de ecosistemas open source en npm/PyPI y servidores MCP para agentes autónomos con validación estricta de capacidades (human-in-the-loop).",
  ],
  en: [
    "Senior software engineer specialized in distributed-systems architecture, modular micro-kernels and high-performance web engineering. A track record leading the full cycle of multi-tenant B2B and SaaS platforms in production, putting transactional integrity, strict data isolation and a solid backend first.",
    "I design financial cores with C#, .NET 9, PostgreSQL and TypeScript/React: double-entry ledgers whose balance the database enforces, more than 150 RLS policies in production and automated suites of more than 1,800 tests (xUnit/Playwright). I build open-source ecosystems on npm/PyPI and MCP servers for autonomous agents with strict capability checks (human in the loop).",
  ],
};
