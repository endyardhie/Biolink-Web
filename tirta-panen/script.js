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
const product = document.querySelector("#product");
const weight = document.querySelector("#weight");
function refresh() {
  const kg = weight.valueAsNumber;
  const price = Number(product.value) - (kg >= 25 ? 2000 : 0);
  document.querySelector("#rate").value = currency(price);
  const total = weight.validity.valid ? currency(price * kg) : "—";
  document.querySelector("#total").value = total;
  return product.selectedOptions[0].text + " · " + kg + " kg × " + currency(price) + " = " + total;
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = refresh();
  if (form.reportValidity() && message) copyText(document.title + "\n" + message);
});
refresh();
