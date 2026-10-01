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
