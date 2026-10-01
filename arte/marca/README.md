# La marca SW de swlarot.cc

Propuesta del 01/10/2026 (plan 2, Task 11), hecha con `vorluno-identity-craft`. Jose decide; puede pedir otra ronda.

## Qué es
- **El «SW» ancho** (`sw-ancho.svg`): la marca de la nav. Contornos de **Archivo 900 · wdth 125**, la misma familia y el mismo
  corte que los títulos del sitio, con tracking −20/1000. Se dibuja en trazados (no con la fuente) para que no cambie de forma
  mientras carga la tipografía.
- **El icono** (`sw-icono-tinta.svg`, ruta B · Tinta): la viñeta de tinta del sitio —la única superficie oscura de cada
  página (spec §4)— con «SW» en papel, en **Archivo 900 · wdth 62** (el corte más estrecho de la familia: a 16 px las letras
  quedan más altas). Es el favicon, el `apple-icon` y el `icon.svg`.

Los contornos se extrajeron con fontTools de la Archivo variable que sirve Google Fonts (licencia SIL OFL, que permite usar
la fuente en un logotipo). Colores: tinta `#15130F`, papel `#F5F1E9` (los del avatar, spec §4).

## Las rutas
| Ruta | Qué | Resultado |
|---|---|---|
| A · Viñeta | papel con borde de tinta, letras en tinta | **Descartada:** reprueba la P5 (recortes de plataforma): la máscara de iOS y el círculo de los perfiles cortan el marco en trozos que no se ven intencionales. |
| **B · Tinta** | la viñeta de tinta, letras en papel | **Recomendada y en uso.** Pasa el Grupo A: P1 (16/24/32 px reales), P2 (desenfoque), P3 (es ya una tinta), P4 (1 bit + 1 px) y P5 (círculo y squircle). En una barra de pestañas oscura el cuadro se funde, pero las letras en papel se leen. |

Evidencia: `C:\vorluno\dev\swlarot\planning\evidencia\marca\` — `marca-sw-pruebas-grupo-a.png` (las seis combinaciones de ruta
× corte: 16 px ×8, 32 px ×4, 128 px, desenfoque, 1 bit + 1 px, círculo) y `marca-sw-rutas.png` (aplicadas: pestaña clara y
oscura, icono de iOS, avatar).

## Lo que no es (todavía)
Es un **logotipo de iniciales**, no un monograma en sentido estricto: las letras no comparten estructura (`identity-craft/03`
§7). Lo distintivo lo pone el sistema (la viñeta de tinta), no la ligadura. Si Jose quiere un monograma de verdad —por
ejemplo, la «S» y la «W» con el trazo a mano del avatar—, es la siguiente ronda.

## Regenerar
`node --experimental-strip-types --no-warnings scripts/marca.ts` (desde `apps/swlarot`) → `app/icon.svg`,
`app/apple-icon.png`, `app/favicon.ico` y `lib/marca.generado.ts`.
