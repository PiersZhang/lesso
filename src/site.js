const header = document.querySelector("header");
const menu = document.querySelector(".hamburger");
function setMenu(open) {
  header.classList.toggle("expanded", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => setMenu(!header.classList.contains("expanded"));
matchMedia("(max-width: 1100px)").onchange = () => setMenu(false);
for (const toggle of document.querySelectorAll(".nav-group button")) {
  toggle.onclick = () =>
    toggle.setAttribute(
      "aria-expanded",
      String(toggle.getAttribute("aria-expanded") !== "true"),
    );
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || document.fullscreenElement) return;
  const dialog = document.querySelector("dialog[open]");
  if (dialog) dialog.close();
  else setMenu(false);
});
function onScroll() {
  header.classList.toggle("solid", window.scrollY > 32);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const search = document.querySelector("#search");
const input = search.querySelector("input");
const results = search.querySelectorAll("[data-search]");
input.oninput = () => {
  const query = input.value.trim().toLowerCase();
  let found = false;
  for (const item of results) {
    item.hidden = !item.dataset.search.includes(query);
    if (!item.hidden) found = true;
  }
  search.querySelector("p").hidden = found;
};
document.querySelector(".open-search").onclick = () => {
  setMenu(false);
  search.showModal();
  input.focus();
};
document.querySelector(".regions").onclick = () => {
  setMenu(false);
  document.querySelector("#regions").showModal();
};
const film = document.querySelector("#film");
const video = film.querySelector("video");
for (const watch of document.querySelectorAll(".watch")) {
  watch.onclick = () => {
    film.showModal();
    video.play().catch((error) => {
      if (error.name === "AbortError" && !film.open) return;
      console.error("Could not play the group film:", error);
      film.querySelector('[role="alert"]').hidden = false;
    });
  };
}
film.onclose = () => video.pause();
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      dialog.close();
  };
}
for (const collection of document.querySelectorAll(".collection")) {
  const buttons = collection.querySelectorAll("[data-filter]");
  for (const button of buttons) {
    button.onclick = () => {
      for (const b of buttons)
        b.setAttribute("aria-pressed", String(b === button));
      for (const item of collection.querySelectorAll("[data-category]")) {
        item.hidden =
          button.dataset.filter !== "All" &&
          button.dataset.filter !== item.dataset.category;
      }
    };
  }
}
const form = document.querySelector("form");
if (form) {
  const params = new URLSearchParams(location.search);
  const subject = form.elements.namedItem("Subject");
  if (subject)
    subject.value =
      params.get("position") || params.get("office") || subject.value;
  form.onsubmit = (event) => {
    event.preventDefault();
    const draft = [...new FormData(form)]
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([draft], { type: "text/plain" }));
    link.download = "Lesso-draft.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
}
