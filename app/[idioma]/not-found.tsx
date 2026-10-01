import type { Metadata } from "next";
import { NoEncontrada } from "@/components/NoEncontrada";

/** Una 404 no hereda la canónica ni los hreflang de la portada (los pone el layout); el `noindex` ya lo pone Next. */
export const metadata: Metadata = { alternates: {} };

export default function NotFound() {
  return <NoEncontrada />;
}
