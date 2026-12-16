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
const arrival = document.querySelector("#arrival");
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
arrival.min = arrival.value = now.toISOString().slice(0, 10);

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

  const departure = document.querySelector("#leave");
  if (arrival.valueAsDate && arrival.validity.valid) {
    const date = arrival.valueAsDate;
    date.setUTCDate(date.getUTCDate() + count);
    const format = (d) => d.toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "UTC" });
    departure.textContent = "Keluar pada " + format(date);
    notes =
      "Masuk pada " +
      format(arrival.valueAsDate) +
      " · " +
      count +
      " malam. " +
      departure.textContent;
  } else {
    departure.textContent = "Pilih tanggal masuk mulai hari ini.";
  }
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
