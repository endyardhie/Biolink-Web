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
const schedule = document.querySelector("#schedule");
const date = schedule.elements.date;
function setEarliestDate() {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  date.min = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}
setEarliestDate();
schedule.onsubmit = (event) => {
  event.preventDefault();
  setEarliestDate();
  if (!schedule.reportValidity()) return;
  const fields = new FormData(schedule);
  const day = new Date(fields.get("date") + "T12:00").toLocaleDateString("id-ID", { dateStyle: "long" });
  copyText(
    document.title +
      "\n" +
      document.querySelector("#appointment-title").textContent +
      " · " +
      fields.get("model") +
      "\n" +
      day +
      " · " +
      fields.get("slot"),
  );
};
