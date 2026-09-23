/* The hero drawing's legend: pointing at or focusing a key isolates that
 * layer and shows its caption; clicking pins it (so touch works). Without JS
 * the captions read as a plain list and the drawing shows every layer. */
(function () {
  "use strict";
  var fig = document.getElementById("stack");
  var legend = document.querySelector(".legend");
  if (!fig || !legend) return;
  var keys = legend.querySelectorAll(".key");
  var pinned = null;
  var hovered = null;
  legend.querySelector(".legend__hint").hidden = false;
  legend.classList.add("legend--live");

  function show(layer) {
    [fig, legend].forEach(function (el) {
      if (layer) el.dataset.active = layer;
      else delete el.dataset.active;
    });
  }

  keys.forEach(function (key) {
    var layer = key.dataset.layer;
    key.addEventListener("pointerenter", function () { hovered = layer; show(layer); });
    key.addEventListener("pointerleave", function () { hovered = null; show(pinned); });
    key.addEventListener("focus", function () { show(layer); });
    key.addEventListener("blur", function () { show(pinned); });
    key.addEventListener("click", function () {
      pinned = pinned === layer ? null : layer;
      keys.forEach(function (k) { k.setAttribute("aria-pressed", String(k.dataset.layer === pinned)); });
      show(pinned || hovered);
    });
  });
})();
