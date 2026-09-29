import { Archivo, Geist_Mono } from "next/font/google";

/** Archivo con el eje de ancho (títulos a 125 %, texto a 100 %) y Geist Mono para leyendas y rótulos (spec §4). */
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
