"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { rutaInterna, rutaEn } from "@/lib/idioma";
import { textos } from "@/lib/textos";

export function NoEncontrada() {
  const { idioma } = rutaInterna(usePathname() ?? "/");
  const t = textos(idioma);
  return (
    <main className="minima">
      <h1 className="minima-nombre">{t.noEncontrada.titulo}</h1>
      <Link href={rutaEn(idioma, "/")}>{t.noEncontrada.volver}</Link>
    </main>
  );
}
