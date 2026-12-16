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

const kilo = document.querySelector("#kilo");
const rates = document.querySelectorAll("[data-rate]");
const summary = document.querySelector("#summary");
const total = document.querySelector("#total");
function updateEstimate() {
  const selected = document.querySelector('[data-rate][aria-pressed="true"]');
  const weight = kilo.value + " kg";
  const cost = "Rp" + (Number(kilo.value) * Number(selected.dataset.rate)).toLocaleString("id-ID");
  document.querySelector("#weight").value = weight;
  kilo.setAttribute("aria-valuetext", weight);
  document.querySelector("#cost").textContent = total.value = cost;
  summary.textContent =
    selected.firstChild.textContent.trim() +
    " · " +
    weight +
    " · " +
    selected.querySelector("small").textContent;
}
kilo.oninput = updateEstimate;
rates.forEach(
  (rate) =>
    (rate.onclick = () => {
      rates.forEach((button) => button.setAttribute("aria-pressed", String(button === rate)));
      updateEstimate();
    }),
);
document.querySelector(".send").onclick = () =>
  copyText(document.title + "\n" + summary.textContent + "\nEstimasi biaya " + total.value);
updateEstimate();
