import type { NextConfig } from "next";
import path from "node:path";

/*
  swlarot.cc (29/09/2026): la tercera app del monorepo — el portafolio personal de José, un libro de viñetas en inglés y
  español (spec: C:\vorluno\dev\swlarot\planning\SPEC-SWLAROT-2026-09-29.md). Misma receta que developers: salida
  `standalone` para el Dockerfile, trazado desde la raíz del repo. Sin indicador de desarrollo: el test de reposo cuenta
  escrituras al DOM y no debe contar las de Next.
*/
const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false, // el CLAUDE.md del repo es nuestro (raíz); Next no genera el suyo aquí
  devIndicators: false,
  transpilePackages: ["@vorluno/contenido"],
  outputFileTracingRoot: path.join(__dirname, "../../"),
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
};

export default nextConfig;
