import { menu } from "./menu";
const phone = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? "5352898748").replace(/\D/g, "");
const key = "breakfast-order";
const quantities: Record<number, number> = JSON.parse(
  localStorage.getItem(key) || "{}",
);
const el = (id: string) => document.getElementById(id)!;
const order = el("order") as HTMLDialogElement;
const money = (cents: number) => "$" + (cents / 100).toFixed(2);
el("bag").onclick = () => order.showModal();
el("browse").onclick = el("closeOrder").onclick = () => order.close();
export function change(id: number, step: number) {
  quantities[id] = Math.max(0, (quantities[id] || 0) + step);
  renderOrder();
  localStorage.setItem(key, JSON.stringify(quantities));
}
for (const [id] of menu) {
  el("row" + id)
    .querySelectorAll("button")
    .forEach(
      (btn) => (btn.onclick = () => change(id, Number(btn.dataset.step))),
    );
}
function renderOrder() {
  let total = 0,
    count = 0;
  const lines = ["¡Hola! Quisiera pedir:", ""];
  for (const [id, name, , price] of menu) {
    const row = el("row" + id),
      qty = quantities[id] || 0;
    row.hidden = !qty;
    if (!qty) continue;
    const amount = qty * Math.round(price * 100);
    count += qty;
    total += amount;
    row.querySelector("span")!.textContent = String(qty);
    row.querySelector("b")!.textContent = money(amount);
    lines.push(qty + " × " + name + " — " + money(amount));
  }
  el("count").hidden = !count;
  el("count").textContent = String(count);
  el("bag").setAttribute("aria-label", "Ver pedido, " + count + " productos");
  el("items").hidden = !count;
  el("noItems").hidden = !!count;
  el("total").textContent = money(total);
  lines.push("", "Total: " + money(total));
  const recipient = /^[1-9]\d{6,14}$/.test(phone) ? phone : "";
  el("hint").textContent = recipient
    ? "Revisa y envía tu pedido en WhatsApp."
    : "Elige el contacto en WhatsApp para enviar tu pedido.";
  el("checkout").setAttribute(
    "href",
    "https://wa.me/" +
      recipient +
      "?text=" +
      encodeURIComponent(lines.join("\n")),
  );
}
renderOrder();
