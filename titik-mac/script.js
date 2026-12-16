const $ = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const money = (value) => "Rp" + value.toLocaleString("id-ID");
const pages = all("#views>section");
const links = all("nav button");
function navigate(id) {
  pages.forEach((page) => (page.hidden = page.id !== id));
  links.forEach((button) => {
    if (button.dataset.to === id) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  $("#views").scrollTop = 0;
  $("#" + id).focus({ preventScroll: true });
}
all("[data-to]").forEach((button) => (button.onclick = () => navigate(button.dataset.to)));
async function copy(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    const label = button.querySelector("span");
    label.textContent = "Tersalin";
    clearTimeout(button.timer);
    button.timer = setTimeout(() => (label.textContent = "Salin rincian"), 2000);
  } catch {
    window.prompt("Salin rincian", value);
  }
}
$("#share").onclick = async () => {
  if (navigator.share && location.protocol !== "file:") {
    try {
      await navigator.share({ title: document.title, url: location.href });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(location.href);
    $("#shared").hidden = false;
    setTimeout(() => ($("#shared").hidden = true), 2000);
  } catch {
    window.prompt("Salin tautan", location.href);
  }
};
const modal = $("dialog");
$(".close").onclick = () => modal.close();
modal.onclick = (event) => {
  if (event.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (
    event.clientX < r.left ||
    event.clientX > r.right ||
    event.clientY < r.top ||
    event.clientY > r.bottom
  )
    modal.close();
};
function openOrder(index) {
  $("#item").selectedIndex = index;
  $("#qty").textContent = "1";
  calculate();
  modal.showModal();
  modal.scrollTop = 0;
}
all("[data-buy]").forEach(
  (button) => (button.onclick = () => openOrder(Number(button.dataset.buy))),
);
function today() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
all("[type=date]").forEach((input) => (input.min = input.value = today()));
function calculate() {
  const option = $("#item").selectedOptions[0];
  const units = Number($("#qty").textContent);
  let amount = Number(option.value) * units;
  const note = [
    document.title,
    option.textContent,
    units + " " + $("#unit").textContent.toLowerCase(),
  ];
  $("#less").disabled = units <= 1;
  $("#more").disabled = units >= 30;
  const extra = $("#extra").selectedOptions[0];
  amount += units * Number(extra.value);
  note.push(extra.textContent);
  $("#total").value = money(amount);
  return [...note, "Total " + money(amount)].join("\n");
}
function changeQty(delta) {
  $("#qty").textContent = Number($("#qty").textContent) + delta;
  calculate();
}
$("#less").onclick = () => changeQty(-1);
$("#more").onclick = () => changeQty(1);
$("#order").oninput = calculate;
$("#order").onsubmit = (event) => {
  event.preventDefault();
  copy(calculate(), $("#copy"));
};

const filters = all(".bar button");
filters.forEach(
  (filter, i) =>
    (filter.onclick = () => {
      filters.forEach((btn) => btn.setAttribute("aria-pressed", String(filter === btn)));
      all(".option").forEach((btn, k) => (btn.hidden = i !== 0 && k % 2 !== i - 1));
    }),
);
const models = all("#feature select");
models[1].selectedIndex = 1;
function compare() {
  const costs = Array.from(models, (model, k) => {
    const idx = model.selectedIndex;
    const product = all(".option")[idx];
    const card = all(".compare")[k];
    card.replaceChildren(
      product.querySelector("img").cloneNode(),
      product.querySelector("small").cloneNode(true),
      product.querySelector("b").cloneNode(true),
    );
    return Number($("#item").options[idx].value);
  });
  $("#gap").textContent =
    models[0].value === models[1].value
      ? "Pilih dua model berbeda."
      : "Selisih harga " + money(Math.abs(costs[0] - costs[1]));
}
models.forEach((model) => (model.onchange = compare));
compare();
