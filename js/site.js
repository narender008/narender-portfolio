/* Everything here adds to a page that is complete without it: the legend that
 * isolates a layer, one arrival per block, the count of the hero figures, the
 * top bar's pill and current section, and what answers the pointer.
 * css/site.css owns how each one looks; this file only sets the attributes and
 * variables it reads. */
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

  /* ---- Each block arrives once --------------------------------------------- */
  /* Only a block that starts below the window waits, so nothing that is already
   * on screen disappears first. Blocks that come into view together, such as a
   * row of cards, follow one another. The wide upper margin counts what a jump
   * passed over as seen, so it is there on the way back. The lower one is a fixed
   * length: a share of a very tall window is more than the page has left under
   * its last blocks, and those would wait for ever. */
  if (!still.matches && "IntersectionObserver" in window) {
    var arrivals = new IntersectionObserver(function (entries) {
      entries.filter(function (entry) { return entry.isIntersecting; }).forEach(function (entry, i) {
        arrivals.unobserve(entry.target);
        entry.target.style.setProperty("--d", Math.min(i, 5));
        delete entry.target.dataset.await;
        entry.target.dataset.arrive = "";
      });
    }, { rootMargin: "100000px 0px -96px 0px" });
    all(".rise").filter(function (el) {
      return el.getBoundingClientRect().top >= window.innerHeight;
    }).forEach(function (el) {
      el.dataset.await = "";
      arrivals.observe(el);
      el.addEventListener("animationend", function (event) {
        if (event.animationName === "rise") delete el.dataset.arrive;
      });
    });

    /* On a phone the drawing starts below the window; it assembles once it can
     * be seen. */
    var box = figure.getBoundingClientRect();
    if (box.top + box.height * 0.3 > window.innerHeight) {
      figure.dataset.wait = "";
      new IntersectionObserver(function (entries, seen) {
        if (!entries[0].isIntersecting) return;
        delete figure.dataset.wait;
        seen.disconnect();
      }, { threshold: 0.3 }).observe(figure);
    }
  }

  /* ---- The hero figures count up once ------------------------------------- */
  /* The final text stays in the page for a screen reader; what counts is a copy
   * that is hidden from it. Each tile has a fixed width, so nothing moves. The
   * availability counts only its decimals: a low one would be read as a fact. */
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
      var end = Number(parts[2]), places = (parts[2].split(".")[1] || "").length;
      return { dd: dd, text: text, shown: shown, before: parts[1], from: places ? Math.floor(end) : 0, end: end,
               after: parts[3], places: places };
    });
    var began = null, printing = false;
    window.addEventListener("beforeprint", function () { printing = true; step(began); }, { once: true });
    function step(now) {
      if (began === null) began = now;
      var t = printing ? 1 : Math.min(1, (now - began) / 1100);
      var eased = 1 - Math.pow(1 - t, 4);
      runs.forEach(function (run) {
        run.shown.textContent = run.before + (run.from + (run.end - run.from) * eased).toFixed(run.places) + run.after;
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
  var parts = all(".part, .guide, .signal", figure).map(function (el) { return { el: el }; });
  var light = document.querySelector(".light");
  var lines = light.firstElementChild;
  var magnets = all(".magnet");
  var pointer = null;        /* last position in the window, or null when away */
  var at = null;             /* where the light has got to */
  var group = null;          /* the .lit group under the pointer */
  var hot = null;            /* the panel under the pointer */
  var places = new Map();    /* panel or button -> its box in page pixels */
  var glows = new Map(all(".panel").map(function (panel) {
    var el = document.createElement("span");
    el.className = "panel__light";
    el.setAttribute("aria-hidden", "true");
    return [panel, panel.appendChild(el)];
  }));                       /* panel -> the element that draws its light */
  var last = 0;
  var frame = 0;
  var nav = document.querySelector(".top__nav");
  var links = all("a", nav);
  var sections = links.map(function (link) { return document.querySelector(link.hash); });
  var current = null;        /* the link of the section being read */
  var shown = null;          /* the link the bar last scrolled to */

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

  /* Where the bar's links scroll to for one of them to be in clear view: past the
   * fade on the left, and well before the pinned last link. */
  function inNav(link) { return link ? link.offsetLeft - nav.offsetLeft - 48 : 0; }

  /* The section that has passed the upper third of the window; at the end of the
   * page the last one, which can be too short to get there. */
  function mark() {
    var line = window.innerHeight * 0.35;
    var next = links.filter(function (link, i) { return sections[i].getBoundingClientRect().top <= line; }).pop() || null;
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) next = links[links.length - 1];
    if (next === current) return;
    if (current) current.removeAttribute("aria-current");
    if (next) next.setAttribute("aria-current", "true");
    current = next;
  }

  /* On a phone the bar follows once the page has come to rest. The links glide to
   * their new place, but the scroll itself is one step while nothing else moves:
   * in Chrome, a second smooth scroll can stop the page on its way to a link. */
  function follow() {
    if (shown === current) return;
    if (nav.matches(":active")) return restSoon();   /* never under a finger */
    shown = current;
    var from = nav.scrollLeft;
    nav.scrollLeft = inNav(current);
    var moved = nav.scrollLeft - from;
    if (!moved || still.matches) return;
    links.slice(0, -1).forEach(function (link) {
      link.animate({ translate: [moved + "px", "0"] }, { duration: 350, easing: "ease-out" });
    });
  }

  /* How each part moves, from the stylesheet; a phone's width has its own. The
   * layers start to part at once where the drawing stands beside the text, and
   * on a phone, where it is below it, when it has come well into the window.
   * clientHeight, because innerHeight changes as a phone's address bar folds. */
  var stage = document.querySelector(".hero__stage");
  var start = 0;             /* page scroll at which the layers start to part */
  function readParts() {
    var motion = Number(getComputedStyle(figure).getPropertyValue("--motion"));
    start = getComputedStyle(stage).position === "sticky" ? 0 :
      Math.max(0, figure.getBoundingClientRect().top + window.scrollY - document.documentElement.clientHeight * 0.6);
    parts.forEach(function (part) {
      var css = getComputedStyle(part.el);
      ["dx", "dy", "near", "grow"].forEach(function (name) { part[name] = css.getPropertyValue("--" + name) * motion; });
    });
  }
  readParts();

  /* apart: 0 to 1. ex, ey: -0.5 to 0.5. Written as translate and scale, because a
   * variable set on a part would restyle everything in it in every frame. */
  function moveParts(apart, ex, ey) {
    parts.forEach(function (part) {
      if (part.grow) part.el.style.scale = "1 " + (1 + part.grow * apart);
      else part.el.style.translate = (part.dx * apart - 22 * part.near * ex) + "px " + (part.dy * apart - 16 * part.near * ey) + "px";
    });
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
    aim(event.target);
    queue();
  }

  /* What is under the pointer. Asked again when the page scrolls, because the
   * pointer then rests on something new without moving. */
  function aim(under) {
    var target = under instanceof Element ? under : null;
    var nextGroup = target && target.closest(".lit");
    var nextHot = target && target.closest(".panel");
    /* A panel that leans away from the pointer at its edge is still the one
     * pointed at; without this it would flicker. */
    if (hot && !nextHot && !(target && target.closest(".top"))) {
      var box = place(hot), x = pointer.x + window.scrollX - box.x, y = pointer.y + window.scrollY - box.y;
      if (x >= 0 && y >= 0 && x <= box.w && y <= box.h) nextHot = hot;
    }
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
    light.dataset.on = hot || (target && target.closest(".glass")) ? "panel" : "";
  }

  function lightPanels(x, y) {
    if (!group) return;
    var panels = all(".panel", group);
    panels.forEach(place);
    panels.forEach(function (panel) {
      var box = place(panel);
      var px = x - box.x, py = y - box.y;
      var glow = glows.get(panel).style;
      /* The edge light reaches 15rem; a panel beyond it has nothing to redraw. */
      if (panel !== hot && (px < -240 || py < -240 || px > box.w + 240 || py > box.h + 240)) {
        if (glow.getPropertyValue("--px")) { glow.removeProperty("--px"); glow.removeProperty("--py"); }
        return;
      }
      glow.setProperty("--px", px + "px");
      glow.setProperty("--py", py + "px");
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
    var scrolled = window.scrollY, aside = window.scrollX;
    mark();
    top.classList.toggle("top--pill", scrolled > 30);
    if (still.matches) return;

    if (pointer) {
      magnets.forEach(place);   /* all reads before the first write */
      lightPanels(pointer.x + aside, pointer.y + scrolled);
      pullButtons(pointer.x + aside, pointer.y + scrolled);
    }
    var drawn = scrolled < start + 360 + window.innerHeight * 1.5;
    var apart = clamp((scrolled - start) / 360, 0, 1);
    if (!pointer) {
      if (drawn) moveParts(apart, at ? at.x / window.innerWidth - 0.5 : 0, at ? at.y / window.innerHeight - 0.5 : 0);
      return;
    }

    var catchUp = 1 - Math.pow(0.84, Math.min(64, now - last) / 16.7);
    last = now;
    at.x += (pointer.x - at.x) * catchUp;
    at.y += (pointer.y - at.y) * catchUp;
    /* Whole pixels: half of one would blur the grid lines. */
    var x = Math.round(at.x), y = Math.round(at.y);
    light.style.transform = "translate(" + x + "px," + y + "px)";
    lines.style.transform = "translate(" + -x + "px," + -y + "px)";
    if (drawn) moveParts(apart, at.x / window.innerWidth - 0.5, at.y / window.innerHeight - 0.5);
    if (Math.abs(pointer.x - at.x) + Math.abs(pointer.y - at.y) > 1) queue();
  }
  function queue() { if (!frame) frame = requestAnimationFrame(tick); }

  /* On a phone's width the links scroll sideways, and one that takes focus by
   * keyboard can be past the bar's edge. A press must not move them: the link
   * would slide away before the release. */
  nav.addEventListener("focusin", function (event) {
    if (event.target.matches(":focus-visible")) nav.scrollLeft = inNav(event.target);
  });
  document.addEventListener("pointermove", point, { passive: true });
  document.documentElement.addEventListener("pointerleave", rest);
  var resting = 0;
  function restSoon() {
    clearTimeout(resting);
    resting = setTimeout(follow, 160);
  }
  window.addEventListener("scroll", function () {
    restSoon();
    places.clear();          /* the hero holds its place while the page moves */
    if (pointer) aim(document.elementFromPoint(pointer.x, pointer.y));
    queue();
  }, { passive: true });
  window.addEventListener("resize", function () {
    markBeside();            /* a new width can put other cards side by side */
    shown = undefined;       /* and scroll the bar's links out of sight */
    restSoon();
    places.clear();
    readParts();
    queue();
  });
  /* An open card makes its row tall. The closed ones beside it leave the row's
   * shared lines for as long, so they do not stretch; the label that was clicked
   * stays where it is. */
  var ships = all(".slot--ship:not(.slot--wide) > .ship");
  var isOpen = function (ship) { return ship.querySelector(".more").open; };
  var clicked = null;        /* where the label was before the card changed */
  document.addEventListener("click", function (event) {
    if (event.target.closest(".more summary")) clicked = event.target.closest(".more").getBoundingClientRect().top;
  });
  function markBeside() {
    var rows = ships.map(function (ship) { return ship.parentElement.offsetTop; });
    ships.forEach(function (ship, i) {
      var beside = !isOpen(ship) && ships.some(function (other, j) { return rows[i] === rows[j] && isOpen(other); });
      ship.toggleAttribute("data-beside", beside);
    });
  }
  document.addEventListener("toggle", function (event) {
    markBeside();
    if (clicked !== null) window.scrollBy({ top: event.target.getBoundingClientRect().top - clicked, behavior: "instant" });
    clicked = null;
    places.clear();
  }, true);
  still.addEventListener("change", function () {
    rest();
    parts.forEach(function (part) { part.el.style.removeProperty("translate"); part.el.style.removeProperty("scale"); });
    queue();
  });
  queue();
})();
