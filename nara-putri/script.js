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
document.querySelector("#brief").onsubmit = (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  location.href =
    "mailto:nara@example.com?subject=" +
    encodeURIComponent(form.querySelector("select").value) +
    "&body=" +
    encodeURIComponent(form.querySelector("textarea").value);
};
document.querySelector("#kit").onclick = () => {
  const a = document.createElement("a");
  a.download = "nara-palettes.txt";
  a.href =
    "data:text/plain;charset=utf-8," +
    encodeURIComponent(
      "Palet Nara Putri\nViolet #503CE8\nLavender #E7E6FF\nRose #FFD9EA\nYellow #FFDC46\nInk #18172A",
    );
  a.click();
};
