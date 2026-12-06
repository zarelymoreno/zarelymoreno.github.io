// Category filter for the Projects page.
document.addEventListener("DOMContentLoaded", function () {
  var bar = document.querySelector(".project-filter");
  if (!bar) { return; }
  var buttons = bar.querySelectorAll("button[data-filter]");
  var cards = document.querySelectorAll(".project-grid .project-card");
  var empty = document.querySelector(".project-filter__empty");
  Array.prototype.forEach.call(buttons, function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      var shown = 0;
      Array.prototype.forEach.call(buttons, function (b) {
        var active = b === btn;
        b.classList.toggle("btn--primary", active);
        b.classList.toggle("btn--inverse", !active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      Array.prototype.forEach.call(cards, function (card) {
        var cats = (card.getAttribute("data-categories") || "").split(" ");
        var match = filter === "all" || cats.indexOf(filter) !== -1;
        card.hidden = !match;
        if (match) { shown += 1; }
      });
      if (empty) { empty.hidden = shown !== 0; }
    });
  });
});
