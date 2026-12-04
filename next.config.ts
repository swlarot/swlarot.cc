import type { NextConfig } from "next";

/*
  swlarot.cc — el portafolio personal de José, en inglés y español. Repo propio desde el 04/12/2026 (antes era
  apps/swlarot del monorepo devcraft-agency). Salida `standalone` para el Dockerfile. Sin indicador de desarrollo:
  el test de reposo cuenta escrituras al DOM y no debe contar las de Next.
*/
const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
};

export default nextConfig;
