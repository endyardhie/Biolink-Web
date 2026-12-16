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
const cm = document.querySelector("#cm");
function suggest() {
  const size = 36 + Math.ceil((Number(cm.value) - 22) / 0.75);
  document.querySelector("#measure").value = Number(cm.value).toLocaleString("id-ID") + " cm";
  document.querySelector("#recommend").textContent = "EU " + size;
  return size;
}
cm.oninput = suggest;
suggest();
document.querySelector("#choose").onclick = () => {
  document.querySelector("#size").value = String(suggest());
  document.querySelector("#size").dispatchEvent(new Event("input", { bubbles: true }));
  document.querySelector("#fit").close();
  document.querySelector("#order").showModal();
};
const product = document.querySelector("#product");
const cart = document.querySelector("#cart");
const qty = document.querySelector("#qty");
const less = document.querySelector("#less");
const more = document.querySelector("#more");
const total = document.querySelector("#total");
let count = 1;
function calculate() {
  let price = Number(product.value);
  let notes = "";
  notes = "EU " + document.querySelector("#size").value;
  qty.textContent = count;
  less.disabled = count <= 1;
  more.disabled = count >= 20;
  total.value = "Rp" + (price * count).toLocaleString("id-ID");
  return [
    document.title,
    count + " × " + product.selectedOptions[0].textContent,
    notes,
    "Total " + total.value,
  ]
    .filter(Boolean)
    .join("\n");
}
less.onclick = () => {
  count--;
  calculate();
};
more.onclick = () => {
  count++;
  calculate();
};
cart.oninput = calculate;
cart.onsubmit = (event) => {
  event.preventDefault();
  copyText(calculate());
};
calculate();
