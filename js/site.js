/* Everything here adds to a page that is complete without it: the legend that
 * isolates a layer, the top bar's pill, one arrival per section, the count of
 * the hero figures, and what answers the pointer. css/site.css owns how each
 * one looks; this file only sets the attributes and variables it reads. */
(function () {
  "use strict";

  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  var all = function (selector, from) { return Array.from((from || document).querySelectorAll(selector)); };
  var clamp = function (n, low, high) { return Math.min(high, Math.max(low, n)); };

  /* ---- The drawing's legend ----------------------------------------------- */
  /* Pointing at or focusing a key isolates that layer and shows its caption;
   * clicking pins it, so touch works too. */
  var figure = document.getElementById("stack");
  var legend = document.querySelector(".legend");
  (function () {
    var keys = all(".key", legend);
    var pinned = null;
    var hovered = null;

    function show(layer) {
      [figure, legend].forEach(function (el) {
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

  /* ---- One arrival per section -------------------------------------------- */
  /* Only a section that starts below the window waits, so nothing that is
   * already on screen disappears first. */
  if (!still.matches && "IntersectionObserver" in window) {
    var arrivals = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        arrivals.unobserve(entry.target);
        delete entry.target.dataset.await;
        entry.target.dataset.arrive = "";
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    all("main > .section").forEach(function (section) {
      if (section.getBoundingClientRect().top < window.innerHeight) return;
      all(".rise", section).forEach(function (el, i) { el.style.setProperty("--d", Math.min(i, 7)); });
      section.dataset.await = "";
      arrivals.observe(section);
    });
  }

  /* ---- The hero figures count up once ------------------------------------- */
  /* The final text stays in the page for a screen reader; what counts is a copy
   * that is hidden from it. Each tile has a fixed width, so nothing moves. */
  function count() {
    var runs = all(".tile dd").map(function (dd) {
      var text = dd.textContent;
      var parts = /^(\D*)([\d.]+)(.*)$/.exec(text);
      var spoken = document.createElement("span");
      var shown = document.createElement("span");
      spoken.className = "visually-hidden";
      spoken.textContent = text;
      shown.setAttribute("aria-hidden", "true");
      dd.replaceChildren(spoken, shown);
      return { dd: dd, text: text, shown: shown, before: parts[1], end: Number(parts[2]), after: parts[3],
               places: (parts[2].split(".")[1] || "").length };
    });
    var began = null;
    function step(now) {
      if (began === null) began = now;
      var t = Math.min(1, (now - began) / 1100);
      var eased = 1 - Math.pow(1 - t, 4);
      runs.forEach(function (run) {
        run.shown.textContent = run.before + (run.end * eased).toFixed(run.places) + run.after;
        if (t === 1) run.dd.textContent = run.text;
      });
      if (t < 1) requestAnimationFrame(step);
    }
    step(performance.now());
  }
  if (!still.matches && window.scrollY < 200) count();

  /* ---- Scroll and pointer ------------------------------------------------- */
  /* One frame loop for both. It runs while something is still catching up with
   * the pointer and then stops. */
  var top = document.querySelector(".top");
  var drawing = figure.querySelector("svg");
  var light = document.querySelector(".light");
  var lines = light.firstElementChild;
  var magnets = all(".magnet");
  var pointer = null;        /* last position in the window, or null when away */
  var at = null;             /* where the light has got to */
  var group = null;          /* the .lit group under the pointer */
  var hot = null;            /* the panel under the pointer */
  var places = new Map();    /* panel or button -> its box in page pixels */
  var last = 0;
  var frame = 0;

  /* A box from offsets, not getBoundingClientRect: a panel that leans or is
   * still arriving would report where it is drawn, and chase itself. */
  function place(el) {
    var box = places.get(el);
    if (!box) {
      box = { x: 0, y: 0, w: el.offsetWidth, h: el.offsetHeight };
      for (var up = el; up; up = up.offsetParent) { box.x += up.offsetLeft; box.y += up.offsetTop; }
      places.set(el, box);
    }
    return box;
  }

  function cool() {
    if (hot) {
      delete hot.dataset.hot;
      hot.style.removeProperty("--rx");
      hot.style.removeProperty("--ry");
    }
    hot = null;
  }

  function rest() {
    cool();
    if (group) delete group.dataset.on;
    group = null;
    pointer = null;
    delete light.dataset.on;
    magnets.forEach(function (el) { el.style.removeProperty("--ox"); el.style.removeProperty("--oy"); });
  }

  function point(event) {
    if (event.pointerType === "touch" || !mouse.matches || still.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    if (!at) at = { x: pointer.x, y: pointer.y };
    var target = event.target instanceof Element ? event.target : null;
    var nextGroup = target && target.closest(".lit");
    var nextHot = target && target.closest(".panel");
    if (nextGroup !== group) {
      if (group) delete group.dataset.on;
      if (nextGroup) nextGroup.dataset.on = "";
      group = nextGroup;
    }
    if (nextHot !== hot) {
      cool();
      if (nextHot) nextHot.dataset.hot = "";
      hot = nextHot;
    }
    light.dataset.on = target && target.closest(".glass") ? "panel" : "";
    queue();
  }

  function lightPanels(x, y) {
    if (!group) return;
    all(".panel", group).forEach(function (panel) {
      var box = place(panel);
      var px = x - box.x, py = y - box.y;
      /* The edge light reaches 15rem; a panel beyond it has nothing to redraw. */
      if (panel !== hot && (px < -240 || py < -240 || px > box.w + 240 || py > box.h + 240)) {
        if (panel.style.getPropertyValue("--px")) { panel.style.removeProperty("--px"); panel.style.removeProperty("--py"); }
        return;
      }
      panel.style.setProperty("--px", px + "px");
      panel.style.setProperty("--py", py + "px");
      if (panel === hot) {
        /* A wide panel leans half as far, or its ends would swing. */
        var lean = box.w > 420 ? 0.5 : 1;
        panel.style.setProperty("--rx", clamp(1 - 2 * py / box.h, -1, 1) * lean);
        panel.style.setProperty("--ry", clamp(2 * px / box.w - 1, -1, 1) * lean);
      }
    });
  }

  function pullButtons(x, y) {
    magnets.forEach(function (el) {
      var box = place(el);
      var near = x > box.x - 34 && x < box.x + box.w + 34 && y > box.y - 34 && y < box.y + box.h + 34;
      el.style.setProperty("--ox", (near ? (x - box.x - box.w / 2) * 0.28 : 0) + "px");
      el.style.setProperty("--oy", (near ? (y - box.y - box.h / 2) * 0.28 : 0) + "px");
    });
  }

  function tick(now) {
    frame = 0;
    var scrolled = window.scrollY;
    top.classList.toggle("top--pill", scrolled > 30);
    if (still.matches) return;

    var drawn = scrolled < window.innerHeight * 1.5;
    if (drawn) drawing.style.setProperty("--apart", clamp(scrolled / 360, 0, 1));
    if (!pointer) return;

    lightPanels(pointer.x + window.scrollX, pointer.y + scrolled);
    pullButtons(pointer.x + window.scrollX, pointer.y + scrolled);

    var catchUp = 1 - Math.pow(0.84, Math.min(64, now - last) / 16.7);
    last = now;
    at.x += (pointer.x - at.x) * catchUp;
    at.y += (pointer.y - at.y) * catchUp;
    /* Whole pixels: half of one would blur the grid lines. */
    var x = Math.round(at.x), y = Math.round(at.y);
    light.style.transform = "translate(" + x + "px," + y + "px)";
    lines.style.transform = "translate(" + -x + "px," + -y + "px)";
    if (drawn) {
      drawing.style.setProperty("--ex", (at.x / window.innerWidth - 0.5).toFixed(3));
      drawing.style.setProperty("--ey", (at.y / window.innerHeight - 0.5).toFixed(3));
    }
    if (Math.abs(pointer.x - at.x) + Math.abs(pointer.y - at.y) > 1) queue();
  }
  function queue() { if (!frame) frame = requestAnimationFrame(tick); }

  document.addEventListener("pointermove", point, { passive: true });
  document.documentElement.addEventListener("pointerleave", rest);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", function () { places.clear(); queue(); });
  document.addEventListener("toggle", function () { places.clear(); }, true);
  still.addEventListener("change", function () {
    rest();
    ["--apart", "--ex", "--ey"].forEach(function (name) { drawing.style.removeProperty(name); });
    queue();
  });
  queue();
})();
