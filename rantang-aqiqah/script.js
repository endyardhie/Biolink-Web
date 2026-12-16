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
const day = document.querySelector("input[type=date]");
function updateDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  day.min = [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
updateDate();
const pack = document.querySelector("#package");
function refresh() {
  updateDate();
  const packs = Number(form.querySelector("#units").value);
  const boxes = packs * (pack.selectedIndex === 0 ? 40 : 60);
  const total = currency(packs * Number(pack.value));
  form.querySelector("#boxes").value = boxes;
  form.querySelector("#total").value = total;
  return [
    packs + " × " + pack.selectedOptions[0].text,
    form.querySelector("#menuChoice").value,
    boxes + " kotak",
    day.value,
    total,
  ].join(" · ");
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = refresh();
  if (form.reportValidity() && message) copyText(document.title + "\n" + message);
});
refresh();
