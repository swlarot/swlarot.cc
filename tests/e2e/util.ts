import type { BrowserContext, Page } from "@playwright/test";

/** La raíz del sitio bajo prueba (mismo puerto que playwright.config.ts). */
export const RAIZ = `http://localhost:${process.env.SWLAROT_PUERTO ?? "3300"}/`;

/** Para los tests que no son de la entrada: el visitante ya eligió «Silent», así la entrada no tapa la portada. */
export async function sinEntrada(context: BrowserContext): Promise<void> {
  await context.addInitScript(() => { try { localStorage.setItem("swlarot.sonido", "off"); } catch { /* almacenamiento bloqueado */ } });
}

/** Espera a que el Pasador haya enganchado la rueda y las teclas (antes de hidratar, no pasan página). */
export async function pasadorListo(page: Page): Promise<void> {
  await page.locator('[data-pagina][data-pasador="listo"]').waitFor();
}

/** Lo que se sale de su viñeta: cada texto (títulos, párrafos, listas, enlaces) debe quedar dentro de su viñeta, sin tocar el borde de 3 px. */
export async function textoFueraDeViñeta(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const fuera: string[] = [];
    for (const v of document.querySelectorAll<HTMLElement>(".rejilla [data-vineta]")) {
      if (getComputedStyle(v).display === "none") continue;
      const r = v.getBoundingClientRect();
      for (const e of v.querySelectorAll<HTMLElement>("h1, h2, h3, p, li, dt, dd, .caso-completo")) {
        const t = e.getBoundingClientRect();
        if (t.width === 0) continue;
        if (t.bottom > r.bottom - 3 || t.right > r.right - 3 || t.left < r.left + 3 || t.top < r.top + 3) fuera.push(`${e.tagName.toLowerCase()} «${(e.textContent ?? "").trim().slice(0, 32)}»`);
      }
    }
    return fuera;
  });
}

/** Axe sin violaciones graves ni críticas. */
export const graves = (vs: { id: string; impact?: string | null }[]) => vs.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
