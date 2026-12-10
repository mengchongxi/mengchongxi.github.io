const filters = document.querySelector(".tag-filter");
const buttons = [...filters.querySelectorAll("button")];
const publications = [...document.querySelectorAll(".publication")];
const status = document.querySelector("#filter-status");
const note = document.querySelector(".publication-note");

function showTopic(topic) {
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === topic);
  });

  const visible = publications.filter((publication) => {
    publication.hidden = topic !== "all" && publication.dataset.topic !== topic;
    return !publication.hidden;
  });

  note.hidden = !visible.some((publication) => publication.querySelector("sup"));
  const unit = visible.length === 1 ? "publication" : "publications";
  status.textContent = `${visible.length} ${unit} shown.`;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => showTopic(button.dataset.filter));
});

document.querySelectorAll("[data-show-topic]").forEach((link) => {
  link.addEventListener("click", () => {
    if (document.querySelector(link.hash).hidden) {
      showTopic(link.dataset.showTopic);
    }
  });
});

filters.hidden = false;
