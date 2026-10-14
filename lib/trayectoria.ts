import type { Idioma } from "./idioma";

/*
  LA TRAYECTORIA DE JOSE (spec §10, About y el CV imprimible): desde el 13/10/2026 la fuente es SU CV
  (Downloads/JLGM-2026-CV.docx y sus dos exportaciones, JLGM-2026-CV-ES.pdf y JLGM-2026-CV-EN.pdf, que son public/es/cv.pdf
  y public/cv.pdf). El español y el inglés son los suyos, tal cual o condensados para que quepan; nada que no esté en el CV.
  Antes (29/09) era su LinkedIn: las fechas, los cargos y los nombres de empresa del CV lo sustituyen.
  Fuera a propósito: el teléfono del CV (vive solo en el PDF) y cualquier dirección postal.
*/
type Texto = Record<Idioma, string>;
type Fechas = { desde: string; hasta: string | null; puntual?: never };
/** «Freelance (Fiverr)» no lleva fechas en el CV («Proyectos puntuales»): se dice con palabras, no se inventa un periodo. */
type SinFechas = { desde?: never; hasta?: never; puntual: Texto };
export type Empleo = { id: string; rol: Texto; donde: string; modalidad: Texto; logros: Record<Idioma, readonly string[]> } & (Fechas | SinFechas);
export type Certificacion = { nombre: string; emisor: string; fecha: string; credencial?: string };
export type Estudio = { donde: string; titulo: Texto; desde: string; hasta: string; enCurso: boolean };
export type Hackaton = { id: string; nombre: string; fecha: string; evento: Texto; resultado: Texto; linea: Texto; enlace: string };

/** El titular del CV («Full Stack Engineer») con la primera frase de su perfil. */
export const TITULAR: Texto = {
  en: "Full Stack Engineer with systems in production since 2023.",
  es: "Full Stack Engineer con sistemas en producción desde 2023.",
};

export const EMPLEOS: readonly Empleo[] = [
  {
    id: "vorluno", desde: "2025-07", hasta: null, donde: "Vorluno",
    rol: { en: "Lead Engineer", es: "Lead Engineer" },
    modalidad: { en: "Per project · Panamá", es: "Por proyecto · Panamá" },
    logros: {
      es: [
        "Liderazgo técnico: dirijo un equipo de 7 personas; defino la arquitectura, los estándares de código, la revisión y los gates de CI que bloquean regresiones de rendimiento, accesibilidad y contratos.",
        "niiko, plataforma SaaS multi-tenant de operaciones, CRM y agentes de IA, en producción: monorepo Turborepo de 3 apps, 24 paquetes y 2 servicios; 184 políticas RLS, 193 migraciones y más de 5,000 pruebas contra PostgreSQL real.",
        "La app móvil de niiko (React Native y Expo, en desarrollo) y mvoom, decompilador semántico del movimiento web, en producción en mvoom.com y mvoom.cc, con sus paquetes públicos @mvoom/sdk, @mvoom/cli y @mvoom/mcp.",
        "7 sitios web de la firma, de sus productos y de clientes (vorluno.dev, niiko.org, mvoom.com, abogados.pa, gruposolucionespa.com) y un ecosistema open source de 33 repositorios, 8 paquetes en npm y 1 en PyPI.",
      ],
      en: [
        "Technical leadership: I lead a team of 7 and define the architecture, code standards, code review and the CI gates that block regressions in performance, accessibility and contracts.",
        "niiko, a multi-tenant SaaS platform for operations, CRM and AI agents, in production: a Turborepo monorepo of 3 apps, 24 packages and 2 services; 184 RLS policies, 193 migrations and more than 5,000 tests against real PostgreSQL.",
        "The niiko mobile app (React Native and Expo, in development) and mvoom, a semantic decompiler for web motion, in production at mvoom.com and mvoom.cc, with its public packages @mvoom/sdk, @mvoom/cli and @mvoom/mcp.",
        "7 websites for the firm, its products and clients (vorluno.dev, niiko.org, mvoom.com, abogados.pa, gruposolucionespa.com), and an open-source ecosystem of 33 repositories, 8 npm packages and 1 on PyPI.",
      ],
    },
  },
  {
    id: "oruslabs", desde: "2026-01", hasta: "2026-09", donde: "Oruslabs",
    rol: { en: "Software Engineer", es: "Software Engineer" },
    modalidad: { en: "Full-time · Panamá, hybrid", es: "Tiempo completo · Panamá, híbrido" },
    logros: {
      es: [
        "Recauda.ai, cobranza automatizada por WhatsApp, en producción: el motor de cobros recurrentes y conciliación con ejecución idempotente y la lectura de comprobantes con OCR e IA. En la cobranza de Grupo Urbis, el 85 % se lee al primer intento y el tiempo de cobranza bajó un 50 %.",
        "Talento, SaaS de recursos humanos, en producción en talento.com.pa: expedientes, el costo patronal para SIPE y la CSS, y un motor de contratos, cartas de trabajo y certificaciones en PDF.",
        "Nexus, CMO virtual: un agente autónomo que extrae la identidad de la marca, define la estrategia, crea copy, imagen, voz y video con IA, publica en redes y monitorea las conversiones; SaaS multi-tenant con RLS y un gateway de IA multi-modelo.",
      ],
      en: [
        "Recauda.ai, automated collections over WhatsApp, in production: the recurring-collections and reconciliation engine with idempotent execution, and payment receipts read with OCR and AI. In Grupo Urbis collections, 85% are read on the first attempt and collection time dropped by 50%.",
        "Talento, an HR SaaS, in production at talento.com.pa: employee files, employer cost reporting for SIPE and the CSS, and an engine for employment contracts, letters and certifications as PDFs.",
        "Nexus, a virtual CMO: an autonomous agent that extracts a brand's identity, defines the strategy, creates copy, image, voice and video with AI, publishes on social networks and monitors conversions; multi-tenant SaaS with RLS and a multi-model AI gateway.",
      ],
    },
  },
  {
    id: "urbis", desde: "2025-04", hasta: "2025-12", donde: "Grupo Urbis S.A.",
    rol: { en: "Software Engineer", es: "Software Engineer" },
    modalidad: { en: "Full-time · Panamá, hybrid", es: "Tiempo completo · Panamá, híbrido" },
    logros: {
      es: [
        "Reservas de lotes: desarrollé el sistema de reserva y asignación de lotes de los proyectos residenciales, con el flujo comercial completo, desde la entrevista del vendedor con el cliente hasta el cierre.",
        "QuickBooks: integré la API de QuickBooks para sincronizar al instante los pagos iniciales y abonos, y emitir directamente sus facturas y cobros.",
        "Recursos humanos: construí el software de RRHH interno de la empresa, en local (personal, expedientes y documentos en PDF).",
      ],
      en: [
        "Lot reservations: developed the reservation and lot-assignment system for residential projects, with the complete sales flow, from the salesperson's interview with the client through closing.",
        "QuickBooks: integrated the QuickBooks API to instantly sync down payments and installments, and to issue their invoices and receipts directly.",
        "Human resources: built the company's in-house, on-premises HR software (personnel, employee files and PDF documents).",
      ],
    },
  },
  {
    id: "ancer", desde: "2024-10", hasta: "2025-03", donde: "Ancer",
    rol: { en: "Junior Software Engineer", es: "Junior Software Engineer" },
    modalidad: { en: "Independent contractor · Panamá, hybrid", es: "Contratista independiente · Panamá, híbrido" },
    logros: {
      es: [
        "Facturación electrónica: construí la facturación del ERP Core360 integrada con el PAC Factura Fácil, con todo lo que conlleva facturar ante la DGI de Panamá.",
        "Reportería financiera: optimicé el motor de reportes contables (DevExpress) para la emisión masiva de recibos, nóminas y estados de cuenta.",
        "Lógica fiscal: implementé en C# las reglas de negocio y los cálculos monetarios según las normas de la DGI y de la Caja de Seguro Social (CSS).",
        "Resolví incidentes críticos en producción: errores de concurrencia y consultas SQL pesadas que frenaban la base de datos.",
      ],
      en: [
        "Electronic invoicing: built the Core360 ERP's invoicing integrated with the Factura Fácil PAC, with everything involved in invoicing before Panamá's DGI (tax authority).",
        "Financial reporting: optimized the accounting report engine (DevExpress) for bulk issuance of receipts, payrolls and account statements.",
        "Tax logic: implemented in C# the business rules and monetary calculations according to the rules of the DGI and the Caja de Seguro Social (CSS).",
        "Resolved critical production incidents: concurrency errors and heavy SQL queries that were slowing down the database.",
      ],
    },
  },
  {
    id: "clau", desde: "2023-01", hasta: "2024-10", donde: "Cáceres López Auditores (CLAU)",
    rol: { en: "Full Stack Junior", es: "Full Stack Junior" },
    modalidad: { en: "Part-time · La Chorrera, Panamá, hybrid", es: "Medio tiempo · La Chorrera, Panamá, híbrido" },
    logros: {
      es: [
        "Pagly, SaaS de nómina para la legislación de Panamá, en producción: cuotas de la CSS (Ley 462), Seguro Educativo, ISR progresivo, décimo tercer mes, horas extra y liquidaciones; multi-tenant con Clean Architecture, 326 commits y 46 archivos de pruebas.",
        "La plataforma KYC de debida diligencia, en producción: más de 5 tipos de formulario con trazabilidad del 100 %.",
        "Conciliación bancaria automatizada: el cierre fiscal mensual y del ITBMS pasó de 3 días a menos de 24 horas.",
        "Infraestructura: reconfiguré y aseguré la red y los servidores internos con OpenWrt/LuCI y SSH, con 85 % menos caídas de servicio.",
      ],
      en: [
        "Pagly, a payroll SaaS for Panamanian law, in production: CSS contributions (Law 462), Seguro Educativo, progressive ISR income tax, 13th-month pay, overtime and severance; multi-tenant with Clean Architecture, 326 commits and 46 test files.",
        "The KYC due-diligence platform, in production: more than 5 form types with 100% traceability.",
        "Automated bank reconciliation: the monthly fiscal and ITBMS close went from 3 days to under 24 hours.",
        "Infrastructure: reconfigured and secured the internal network and servers with OpenWrt/LuCI and SSH, with 85% fewer service outages.",
      ],
    },
  },
  {
    id: "fiverr", puntual: { en: "One-off projects", es: "Proyectos puntuales" }, donde: "Freelance (Fiverr)",
    rol: { en: "Software Engineer", es: "Software Engineer" },
    modalidad: { en: "Contract projects · remote", es: "Proyectos por encargo · remoto" },
    logros: {
      es: ["Proyectos para clientes internacionales con infraestructura en AWS, aprovisionada como código con Terraform."],
      en: ["Projects for international clients with AWS infrastructure, provisioned as code with Terraform."],
    },
  },
];

/** Las dos finales de 2026 (sección «Hackatones» del CV). */
export const HACKATONES: readonly Hackaton[] = [
  {
    id: "copiloto-tvn", nombre: "Copiloto TVN", fecha: "2026-10", enlace: "https://github.com/vorluno/copiloto-tvn",
    evento: { en: "hackIAthon 2026 · TVN Media challenge", es: "hackIAthon 2026 · reto TVN Media" },
    resultado: { en: "finalists", es: "finalistas" },
    linea: {
      en: "Editorial copilot that prioritizes Panamanian news with cited evidence: 89 of 89 claims with a valid citation.",
      es: "Copiloto editorial que prioriza noticias de Panamá con evidencia citada: 89 de 89 afirmaciones con cita válida.",
    },
  },
  {
    id: "amparo", nombre: "Amparo", fecha: "2026-09", enlace: "https://amparo.vorluno.dev",
    evento: { en: "HackIAthon · Viamatica + ADEN", es: "HackIAthon · Viamatica + ADEN" },
    resultado: { en: "finalists", es: "finalistas" },
    linea: {
      en: "Surgical pre-authorization agent: the AI reads the clinical prose and a deterministic engine of 8 rules decides coverage.",
      es: "Agente de pre-autorización quirúrgica: la IA lee la prosa clínica y un motor determinista de 8 reglas decide la cobertura.",
    },
  },
];

/** Los títulos son los del CV; las fechas, las de su LinkedIn (el CV no las trae). */
export const ESTUDIOS: readonly Estudio[] = [
  { donde: "Universidad Interamericana de Panamá (UIP)", titulo: { en: "Engineering in Software Development, Programming and Databases", es: "Ingeniería en Desarrollo de Software, Programación y Bases de Datos" }, desde: "2025-03", hasta: "2029-01", enCurso: true },
  { donde: "Colegio ICED", titulo: { en: "Bachiller en Ciencias (high school), Computer Science track", es: "Bachiller en Ciencias con Orientación en Informática" }, desde: "2019-01", hasta: "2023-12", enCurso: false },
];

/** Las cuatro técnicas (spec §11, valor por defecto); las de hoja de cálculo y fundamentos quedan en LinkedIn. */
export const CERTIFICACIONES: readonly Certificacion[] = [
  { nombre: "Claude Code in Action", emisor: "Anthropic", fecha: "2026-03", credencial: "yy9zwdmgyg3x" },
  { nombre: ".NET Avanzado", emisor: "LinkedIn", fecha: "2026-03" },
  { nombre: "AI for App Building", emisor: "Google", fecha: "2026-02", credencial: "TVKAZUXURA2T" },
  { nombre: "Google AI", emisor: "Google", fecha: "2026-01", credencial: "RHUGH0D1ZAPN" },
];

/**
 * El stack: las «Competencias técnicas» del CV, condensadas en cuatro grupos para que quepan en su viñeta (la lista
 * completa, con los doce grupos, está en el PDF). Solo nombres de tecnologías, así sirven en los dos idiomas.
 */
export const STACK: readonly { grupo: Texto; items: string }[] = [
  { grupo: { en: "Backend & data", es: "Backend y datos" }, items: "TypeScript, Node.js, NestJS, Python, FastAPI, C# / .NET 9, PostgreSQL 16 (RLS), Drizzle, Prisma, Redis, BullMQ" },
  { grupo: { en: "Frontend & mobile", es: "Frontend y móvil" }, items: "React 19, Next.js 16, Tailwind v4, WebGL2, GSAP, React Native, Expo, Kotlin" },
  { grupo: { en: "AI & integrations", es: "IA e integraciones" }, items: "MCP, tool calling, RAG, WhatsApp Cloud API, Meta APIs, Stripe, PayPal, QuickBooks" },
  { grupo: { en: "Cloud & quality", es: "Nube y calidad" }, items: "Docker, Cloudflare, Google Cloud, AWS, Terraform, GitHub Actions, Playwright, pytest" },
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
/** El periodo de un empleo: sus fechas o, si no las tiene, la palabra del CV. */
export const periodoDe = (idioma: Idioma, e: Empleo): string => (e.puntual ? e.puntual[idioma] : periodo(idioma, e.desde, e.hasta));

/** El resumen: el «Perfil profesional» del CV (13/10/2026), en sus dos idiomas. */
export const RESUMEN: Record<Idioma, readonly string[]> = {
  es: [
    "Full Stack Engineer con sistemas en producción desde 2023. He construido productos de IA para Oruslabs (Recauda.ai y Talento, en producción), sistemas internos para Grupo Urbis, el módulo de facturación electrónica del ERP Core360 en Ancer, y la nómina Pagly y la plataforma KYC de Cáceres López Auditores. En 2026 fui finalista con mi equipo en dos hackatones de IA.",
    "Me especializo en APIs y plataformas para desarrolladores (REST, SDKs generados, servidores MCP), datos multi-tenant con PostgreSQL y Row-Level Security, agentes de IA con permisos acotados y firma humana, frontends de alto nivel con Next.js y WebGL, y apps móviles con React Native y Expo.",
    "Construir y operar productos me dio criterio de punta a punta: decidir la arquitectura, responder por lo que llega a producción y medir el resultado. Busco aportar ese criterio dentro de un equipo de producto con más escala, como ingeniero o líder técnico.",
  ],
  en: [
    "Full Stack Engineer with systems in production since 2023. I have built AI products for Oruslabs (Recauda.ai and Talento, in production), internal systems for Grupo Urbis, the electronic invoicing module of the Core360 ERP at Ancer, and the Pagly payroll system and the KYC platform for Cáceres López Auditores. In 2026 my team and I were finalists in two AI hackathons.",
    "I specialize in APIs and developer platforms (REST, generated SDKs, MCP servers), multi-tenant data with PostgreSQL and Row-Level Security, AI agents with scoped permissions and human sign-off, high-end frontends with Next.js and WebGL, and mobile apps with React Native and Expo.",
    "Building and running products gave me end-to-end judgment: deciding the architecture, owning what reaches production, and measuring the result. I want to bring that judgment to a product team operating at greater scale, as an engineer or technical lead.",
  ],
};
