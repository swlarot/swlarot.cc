import { NextResponse, type NextRequest } from "next/server";
import { decidir } from "./lib/rutas";

/** Next 16: `proxy.ts` es el antiguo middleware. La lógica vive en lib/rutas.ts (probada en bun). */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const d = decidir(pathname, request.headers.get("host") ?? "");
  if (d.tipo === "seguir") return NextResponse.next();
  if (d.tipo === "reescribir") return NextResponse.rewrite(new URL(d.a + search, request.url));
  return NextResponse.redirect(new URL(d.a + search, request.url), 308);
}

// robots.txt y sitemap.xml también pasan, para que www los redirija (lib/rutas los deja seguir en el dominio bueno)
export const config = { matcher: ["/((?!_next/|.*\\..*).*)", "/robots.txt", "/sitemap.xml"] };
