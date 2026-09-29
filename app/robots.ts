import type { MetadataRoute } from "next";

/** robots.txt: todo indexable, los rastreadores de los buscadores con IA nombrados con `allow` (el patrón de developers). */
const IA = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "CCBot", "Bytespider", "Amazonbot", "DuckAssistBot", "meta-externalagent", "YouBot"];
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, ...IA.map((userAgent) => ({ userAgent, allow: "/" }))], sitemap: "https://swlarot.cc/sitemap.xml", host: "https://swlarot.cc" };
}
