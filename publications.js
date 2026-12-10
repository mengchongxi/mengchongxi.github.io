const filters = document.querySelector(".tag-filter");
const buttons = [...filters.querySelectorAll("button")];
const publications = [...document.querySelectorAll(".publication")];
const status = document.querySelector("#filter-status");

function showTopic(topic) {
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === topic);
  });

  const visible = publications.filter((publication) => {
    publication.hidden = topic !== "all" && publication.dataset.topic !== topic;
    return !publication.hidden;
  });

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

const figurePreview = document.querySelector(".figure-preview");
const fullFigure = figurePreview.querySelector("img");

document.querySelectorAll(".paper-cover, .paper-result").forEach((figure) => {
  figure.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    fullFigure.src = figure.href;
    fullFigure.alt = figure.querySelector("img").alt;
    figurePreview.showModal();
  });
});

figurePreview.querySelector("button").addEventListener("click", () => figurePreview.close());

filters.hidden = false;
