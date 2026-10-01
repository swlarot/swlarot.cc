import { test, expect } from "@playwright/test";
import { RAIZ } from "./util";

test("primera visita: la entrada pregunta, con el foco dentro, el resto inerte y sin pasar página", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog", { name: "With sound or without?" })).toBeVisible();
  const con = page.getByRole("button", { name: "With sound" }), sin = page.getByRole("button", { name: "Silent" });
  await expect(con).toBeFocused();
  await page.keyboard.press("Tab"); await expect(sin).toBeFocused();
  await page.keyboard.press("Tab"); await expect(con).toBeFocused();
  await expect(page.locator("[data-pagina]")).toHaveAttribute("inert", "");
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(RAIZ);
});

test("Escape = Silent: guarda «off», la entrada se va, el foco cae en el H1 y no vuelve al recargar", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("swlarot.sonido"))).toBe("off");
  await expect(page.locator("h1")).toBeFocused();
  await page.reload();
  await page.waitForTimeout(400);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("«With sound»: guarda «on», el audio queda desbloqueado y el interruptor lo refleja y lo apaga", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "With sound" }).click();
  expect(await page.evaluate(() => localStorage.getItem("swlarot.sonido"))).toBe("on");
  await expect.poll(() => page.evaluate(() => (window as unknown as { __swlarotSonido: { estado: string } }).__swlarotSonido.estado)).toBe("running");
  const interruptor = page.getByRole("button", { name: "Sound", exact: true });
  await expect(interruptor).toHaveAttribute("aria-pressed", "true");
  await interruptor.click();
  await expect(interruptor).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => localStorage.getItem("swlarot.sonido"))).toBe("off");
});

test("en español, la entrada pregunta en español", async ({ page }) => {
  await page.goto("/es");
  await expect(page.getByRole("dialog", { name: "¿Con sonido o sin sonido?" })).toBeVisible();
});

test("entrar directo a Work no pregunta; sin JavaScript tampoco", async ({ page, browser }) => {
  await page.goto("/work");
  await page.waitForTimeout(400);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(RAIZ);
  await expect(p.getByRole("dialog")).toHaveCount(0);
  await ctx.close();
});

test("con el almacenamiento bloqueado la entrada funciona y no rompe nada", async ({ page }) => {
  const errores: string[] = [];
  page.on("pageerror", (e) => errores.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new DOMException("bloqueado", "SecurityError"); } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Silent" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(errores).toEqual([]);
});

test("al responder, la portada empieza a dibujarse bajo la entrada que se va (sin parpadeo)", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog")).toBeVisible();
  const animandoPortada = await page.evaluate(() => {
    (document.querySelectorAll('[role="dialog"] button')[1] as HTMLButtonElement).click();
    return document.getAnimations().filter((a) => ((a.effect as KeyframeEffect | null)?.target as Element | null)?.closest?.("[data-pagina]")).length;
  });
  expect(animandoPortada).toBeGreaterThan(0);
});

test("en una pantalla baja (teléfono en horizontal) las dos opciones de la entrada se ven enteras", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  for (const n of ["With sound", "Silent"]) {
    const b = await page.getByRole("button", { name: n }).locator(".leyenda").boundingBox();
    expect(b!.y + b!.height, n).toBeLessThanOrEqual(390);
  }
});

test("un doble clic en la entrada cuenta una sola vez (gana la primera respuesta)", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.evaluate(() => {
    const [con, sin] = document.querySelectorAll<HTMLButtonElement>('[role="dialog"] button');
    con.click(); sin.click();
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("swlarot.sonido"))).toBe("on");
});

test("quien llega primero a Work no ve la entrada al pasar luego a la portada", async ({ page }) => {
  await page.goto("/work");
  await page.locator(".nav-marca").click();
  await expect(page).toHaveURL(RAIZ);
  await page.waitForTimeout(500);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
