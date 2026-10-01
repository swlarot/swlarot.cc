"use client";
import { useEffect, useRef, useState } from "react";

/** Copia el correo al portapapeles y lo dice en voz (aria-live). Sin portapapeles (permiso denegado), el enlace mailto sigue al lado. */
export function CopiarCorreo({ correo, textos }: { correo: string; textos: { copiar: string; copiarEtiqueta: string; copiado: string } }) {
  const [hecho, setHecho] = useState(false);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(reloj.current), []);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(correo);
      setHecho(true);
      clearTimeout(reloj.current);
      reloj.current = setTimeout(() => setHecho(false), 2400);
    } catch { /* sin permiso: el mailto está al lado */ }
  };
  return (
    <span className="copiar">
      <button type="button" className="leyenda-boton copiar-boton" onClick={copiar} aria-label={textos.copiarEtiqueta}>{textos.copiar}</button>
      <span className="copiar-aviso" aria-live="polite" data-copiado="">{hecho ? textos.copiado : ""}</span>
    </span>
  );
}
