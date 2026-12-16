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
const rates = {
  makassar: { lcl: 380000, fcl: 10500000 },
  sorong: { lcl: 680000, fcl: 18500000 },
  jayapura: { lcl: 850000, fcl: 23000000 },
};
const form = document.querySelector("#calculator");
const route = document.querySelector("#route");
const service = document.querySelector("#type");
const amount = document.querySelector("#amount");
const unit = document.querySelector("#unit");
const cost = document.querySelector("#cost");
const rupiah = (value) => "Rp" + Math.round(value).toLocaleString("id-ID");
function estimate() {
  const rate = rates[route.value][service.value];
  const shared = service.value === "lcl";
  const measure = shared ? "m³" : "kontainer";
  document.querySelector("#basis").textContent = rupiah(rate) + " per " + measure;
  cost.value = amount.validity.valid ? rupiah(rate * amount.valueAsNumber) : "—";
  return [
    "Surabaya ke " + route.selectedOptions[0].text,
    service.selectedOptions[0].text,
    amount.value + " " + measure,
    "Estimasi " + cost.value,
  ].join("\n");
}
service.oninput = () => {
  const shared = service.value === "lcl";
  unit.textContent = shared ? "Volume (m³)" : "Jumlah kontainer";
  amount.min = amount.step = shared ? "0.01" : "1";
  amount.value = "1";
};
form.oninput = estimate;
form.onsubmit = (event) => {
  event.preventDefault();
  copyText(estimate());
};
estimate();
