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
const wash = document.querySelector("#washType");
const car = document.querySelector("#car");
function refresh() {
  updateDate();
  const fee = currency(Number(wash.value) + Number(car.value));
  form.querySelector("output").value = fee;
  return [
    wash.selectedOptions[0].text,
    car.selectedOptions[0].text,
    day.value,
    form.querySelector("#time").value,
    fee,
  ].join(" · ");
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = refresh();
  if (form.reportValidity() && message) copyText(document.title + "\n" + message);
});
refresh();
