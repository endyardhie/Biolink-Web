const theme = document.querySelector("#theme");
function setDark(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
  theme.setAttribute("aria-pressed", String(enabled));
}
try {
  setDark(localStorage.getItem("biolink-theme") === "dark");
} catch {}
theme.onclick = () => {
  setDark(!document.documentElement.classList.contains("dark"));
  try {
    localStorage.setItem(
      "biolink-theme",
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  } catch {}
};
const search = document.querySelector("input");
const filters = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".template");
const empty = document.querySelector("#empty");
function filter() {
  const category = document.querySelector(".filters [aria-pressed=true]").dataset.category;
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  for (const card of cards) {
    const text = [
      card.querySelector("h2").textContent,
      card.querySelector("p").textContent,
      card.dataset.category,
    ].join(" ");
    card.hidden =
      (category !== "Semua" && category !== card.dataset.category) ||
      !text.toLowerCase().includes(query);
    if (!card.hidden) visible++;
  }
  empty.hidden = visible !== 0;
  document.querySelector("[role=status]").textContent = visible + " template ditemukan";
}
search.oninput = filter;
filters.forEach(
  (button) =>
    (button.onclick = () => {
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      filter();
    }),
);
empty.querySelector("button").onclick = () => {
  search.value = "";
  filters[0].click();
  search.focus();
};
