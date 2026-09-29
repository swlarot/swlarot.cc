import { notFound } from "next/navigation";

/** Cualquier ruta que no es una página del libro → la 404 del libro, con su layout y su idioma. */
export default function Resto(): never {
  notFound();
}
