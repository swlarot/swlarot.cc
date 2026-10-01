/*
  VIBRACIÓN (spec §7). Android: navigator.vibrate. iPhone: Safari no la expone; en iOS 18 un <input type="checkbox" switch>
  vibra al alternarse, y pulsar su <label> por código lo dispara igual. Jose lo prueba en su iPhone en la revisión del
  prototipo; si no es fiable, se retira este camino y en iPhone queda solo el sonido. El nodo se crea en la primera
  vibración, nunca en reposo.
*/
let interruptor: HTMLLabelElement | null = null;

export function vibrar(ms = 10): void {
  if (typeof navigator === "undefined") return;
  if (typeof navigator.vibrate === "function") { navigator.vibrate(ms); return; }
  if (!/iPhone|iPad/.test(navigator.userAgent)) return;
  if (!interruptor) {
    const label = document.createElement("label");
    label.setAttribute("aria-hidden", "true");
    label.style.cssText = "position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", "");
    input.tabIndex = -1;
    label.append(input);
    document.body.append(label);
    interruptor = label;
  }
  interruptor.click();
}
