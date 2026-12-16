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
const distance = document.querySelector("#distance");
const pace = document.querySelector("input");
function calculate() {
  const format = (s) => Math.floor(s / 60) + " menit " + (s % 60) + " detik";
  document.querySelector("#speed").value = format(Number(pace.value));
  document.querySelector("#finish").value = format(pace.value * distance.value);
}
document.querySelector("#pace").oninput = calculate;
calculate();
