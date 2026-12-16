const statusMessage = document.querySelector("[role=status]");
let timeout;
async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    const parent = document.querySelector("dialog[open]") || document.body;
    parent.append(statusMessage);
    statusMessage.textContent = "Berhasil disalin";
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      statusMessage.textContent = "";
    }, 2200);
  } catch {
    window.prompt("Salin teks ini secara manual", value);
  }
}
document.querySelector(".share").onclick = async () => {
  const url = location.href;
  if (navigator.share && location.protocol !== "file:") {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  copyText(url);
};
document.querySelectorAll("[data-open]").forEach((button) => {
  button.onclick = () => document.getElementById(button.dataset.open).showModal();
});
document.querySelectorAll("dialog").forEach((panel) => {
  panel.onclick = (event) => {
    if (event.target !== panel) return;
    const box = panel.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      panel.close();
  };
});
const form = document.querySelector("#quote");
const currency = (value) => "Rp" + Math.round(value).toLocaleString("id-ID");
const items = Array.from(form.querySelectorAll("input[data-price]"));
const shipping = document.querySelector("#shipping");
function refresh() {
  let subtotal = 0;
  const lines = [];
  const valid = items.every((item) => item.validity.valid);
  for (const item of items) {
    const count = item.valueAsNumber;
    if (count > 0) {
      subtotal += Number(item.dataset.price) * count;
      lines.push(count + " × " + item.dataset.label);
    }
  }
  const discount = subtotal >= 150000 ? Math.min(30000, subtotal * 0.1) : 0;
  const total = subtotal - discount + (subtotal ? Number(shipping.value) : 0);
  form.querySelector("#discount").value = valid ? currency(discount) : "—";
  form.querySelector("#sum").value = valid ? currency(total) : "—";
  form.querySelector(".send").disabled = !valid || !subtotal;
  return [
    ...lines,
    shipping.selectedOptions[0].text,
    "Diskon " + currency(discount),
    "Total " + currency(total),
  ].join("\n");
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = refresh();
  if (form.reportValidity() && message) copyText(document.title + "\n" + message);
});
refresh();
