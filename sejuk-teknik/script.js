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

function refresh() {
  const unit = form.querySelector("#ac");
  const install = form.querySelector("#install");
  const pipe = form.querySelector("#pipe");
  const withInstall = Number(install.value) > 0;
  form.querySelector("#pipeLabel").hidden = pipe.disabled = !withInstall;
  const extra = withInstall ? pipe.valueAsNumber : 0;
  const total = Number(unit.value) + Number(install.value) + extra * 95000;
  const result = pipe.validity.valid ? currency(total) : "—";
  form.querySelector("output").value = result;
  return [
    unit.selectedOptions[0].text,
    install.selectedOptions[0].text,
    "Pipa tambahan " + extra + " m",
    result,
  ].join(" · ");
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = refresh();
  if (form.reportValidity() && message) copyText(document.title + "\n" + message);
});
refresh();
