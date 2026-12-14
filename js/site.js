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
      key.disabled = false;
      key.addEventListener("pointerenter", function () { hovered = layer; show(layer); });
      key.addEventListener("focus", function () { show(layer); });
      key.addEventListener("blur", function () { show(pinned); });
      key.addEventListener("click", function () {
        pinned = pinned === layer ? null : layer;
        keys.forEach(function (k) { k.setAttribute("aria-pressed", String(k.dataset.layer === pinned)); });
        show(pinned || hovered);
      });
    });

    /* A caption stays while the pointer is anywhere on the legend, so it can be
     * reached and read, and Escape puts it away. A pinned key stays pinned. */
    function leave() { hovered = null; show(pinned); }
    legend.addEventListener("pointerleave", leave);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && (hovered || legend.contains(document.activeElement))) leave();
    });

    /* A headline figure belongs to a layer too: a mouse on its tile lights that
     * layer in the drawing. The caption stays as it is: a pointer cannot go from
     * the tile to a caption without leaving the tile, and Escape could not put
     * it away. Keyboard and touch have the keys for this. A pinned key wins:
     * the drawing and the caption must not name two layers. */
    all(".tile[data-layer]").forEach(function (tile) {
      tile.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "mouse" && !pinned) figure.dataset.active = tile.dataset.layer;
      });
      tile.addEventListener("pointerleave", function () { show(hovered || pinned); });
    });
  })();

  /* ---- Each block arrives once --------------------------------------------- */
  /* Only a block that starts below the window waits, so nothing that is already
   * on screen disappears first. Blocks that come into view together, such as a
   * row of cards, follow one another. The wide upper margin counts what a jump
   * passed over as seen, so it is there on the way back. The lower one is a fixed
   * length: a share of a very tall window is more than the page has left under
   * its last blocks, and those would wait for ever. It is shorter under a
   * finger, where a swipe stops anywhere and would leave a blank band. */
  if (!still.matches && "IntersectionObserver" in window) {
    var arrivals = new IntersectionObserver(function (entries) {
      var nth = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        arrivals.unobserve(entry.target);
        delete entry.target.dataset.await;
        /* Already above the window: it is simply there, and takes no place in
         * the row that is arriving. */
        if (entry.boundingClientRect.bottom <= 0) return;
        entry.target.style.setProperty("--d", Math.min(nth++, 5));
        entry.target.dataset.arrive = "";
      });
    }, { rootMargin: "100000px 0px " + (mouse.matches ? "-96px" : "-24px") + " 0px" });
    /* A link down the page flies over everything before its target. Those blocks
     * are shown before the flight starts, or it would cross empty screens. */
    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      var to = link && link.hash.length > 1 && document.getElementById(link.hash.slice(1));
      if (!to) return;
      var stop = to.getBoundingClientRect().top;
      all("[data-await]").filter(function (el) { return el.getBoundingClientRect().top < stop; }).forEach(function (el) {
        arrivals.unobserve(el);
        delete el.dataset.await;
      });
    });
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
   * availability counts only its decimals: a low one would be read as a fact.
   * data-count on a tile is when its count starts and how long it runs, in ms,
   * so that it ends as its layer of the drawing lands. Before its start a figure
   * is out of sight, not at zero: a "~0%" that stands still is read as a fact.
   * The stylesheet hides it from the first paint and lets it land by itself, in
   * case this script never runs. A tile without data-count does not count:
   * "~1 TB" on the way to "~2 TB" would be a false figure. */
  function count() {
    var runs = [];
    all(".tile[data-count] .n").forEach(function (fig) {
      var text = fig.textContent;
      var parts = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(text);
      var times = fig.closest(".tile").dataset.count.split(" ").map(Number);
      if (!parts || !(times[1] > 0)) return;
      /* A figure that has landed by itself stays: counting now would take it away again. */
      if (fig.getAnimations && fig.getAnimations().some(function (landing) { return landing.currentTime >= 900; })) return;
      fig.style.animation = "none";
      /* A reader hears the final figure once, not the count. The sign before it
       * is left out: the hidden word beside the figure already says "about". */
      var spoken = document.createElement("span");
      var shown = document.createElement("span");
      spoken.className = "visually-hidden";
      spoken.textContent = parts[2] + parts[3];
      shown.setAttribute("aria-hidden", "true");
      var kept = Array.from(fig.childNodes);
      fig.replaceChildren(spoken, shown);
      var end = Number(parts[2]), places = (parts[2].split(".")[1] || "").length;
      runs.push({ fig: fig, kept: kept, shown: shown, before: parts[1], from: places ? Math.floor(end) : 0, end: end,
                  after: parts[3], places: places, at: times[0], lasts: times[1] });
    });
    var began = null, printing = false;
    window.addEventListener("beforeprint", function () { printing = true; step(began); }, { once: true });
    function step(now) {
      if (began === null) began = now;
      runs = runs.filter(function (run) {
        var t = printing ? 1 : (now - began - run.at) / run.lasts;
        if (t >= 1) { run.fig.replaceChildren.apply(run.fig, run.kept); return false; }
        run.shown.style.visibility = t < 0 ? "hidden" : "";   /* hidden, it still holds its place */
        t = Math.max(t, 0);
        run.shown.textContent = run.before + (run.from + (run.end - run.from) * (1 - Math.pow(1 - t, 4))).toFixed(run.places) + run.after;
        return true;
      });
      if (runs.length) requestAnimationFrame(step);
    }
    step(performance.now());
  }
  if (!still.matches && window.scrollY < 200) count();

  /* ---- Scroll and pointer ------------------------------------------------- */
  /* One frame loop for both. It runs while something is still catching up with
   * the pointer and then stops. */
  var top = document.querySelector(".top");
  var parts = all(".part, .guide, .signal, .pulse", figure).map(function (el) { return { el: el }; });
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
  var pill = false;          /* the bar is a pill */
  var under = -1;            /* page scroll at which the pointer was last aimed */
  var warming = 0, settling = 0;
  var nav = document.querySelector(".top__nav");
  var rail = nav.firstElementChild;   /* the links that scroll sideways on a narrow screen */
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
   * fade on the left, which is 32 px long (nav-fade in the stylesheet). The last
   * link is beside them, so for it they go to their end. */
  function inNav(link) {
    if (!link) return 0;
    return rail.contains(link) ? link.offsetLeft - rail.offsetLeft - 32 : rail.scrollWidth;
  }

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
    var from = rail.scrollLeft;
    rail.scrollLeft = inNav(current);
    var moved = rail.scrollLeft - from;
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
  var held = false;          /* the hero holds its place while they part */
  var gone = 0;              /* page scroll at which the drawing has left the window */
  function readParts() {
    var motion = Number(getComputedStyle(figure).getPropertyValue("--motion"));
    var box = figure.getBoundingClientRect();
    held = getComputedStyle(stage).position === "sticky";
    start = held ? 0 : Math.max(0, box.top + window.scrollY - document.documentElement.clientHeight * 0.6);
    gone = box.bottom + window.scrollY + (held ? 200 : 0) + 100;   /* the hold, and room for a part that has moved down */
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
      delete hot.dataset.rest;
      hot.style.removeProperty("--rx");
      hot.style.removeProperty("--ry");
    }
    hot = null;
  }

  /* A panel eases into its lean, then follows the pointer closely. Without the
   * ease it would snap to the full lean the moment the pointer crosses its edge. */
  function warm(panel) {
    panel.dataset.hot = "new";
    clearTimeout(warming);
    warming = setTimeout(function () { if (hot === panel) panel.dataset.hot = ""; }, 350);
  }

  function rest() {
    cool();
    if (group) delete group.dataset.on;
    group = null;
    pointer = null;
    delete light.dataset.on;
    magnets.forEach(function (el) { el.style.removeProperty("--ox"); el.style.removeProperty("--oy"); });
  }

  /* A pointer that stops is a person reading: the panel lies flat again, and
   * its text is sharp. A page that stops under a still pointer is the same
   * person, so a scroll starts the wait too: Chromium and Firefox send no move
   * after one. */
  function settleSoon() {
    clearTimeout(settling);
    if (hot) settling = setTimeout(function () { if (hot) hot.dataset.rest = ""; }, 600);
  }

  function point(event) {
    if (event.pointerType === "touch" || !mouse.matches || still.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    if (!at) at = { x: pointer.x, y: pointer.y };
    aim(event.target);
    if (hot && "rest" in hot.dataset) { delete hot.dataset.rest; warm(hot); }
    settleSoon();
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
      hot = nextHot;
      if (hot) warm(hot);
    }
    var on = hot || (target && target.closest(".glass")) ? "panel" : "";
    if (light.dataset.on !== on) light.dataset.on = on;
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

  /* The pull grows evenly from the button's middle to the end of its reach, 34 px
   * outside it. A fixed share of the distance would reach its limit near the
   * middle of a wide button, which then only flips from one side to the other. */
  function pullButtons(x, y) {
    magnets.forEach(function (el) {
      var box = place(el);
      var near = x > box.x - 34 && x < box.x + box.w + 34 && y > box.y - 34 && y < box.y + box.h + 34;
      el.style.setProperty("--ox", (near ? (x - box.x - box.w / 2) / (box.w / 2 + 34) * 6 : 0) + "px");
      el.style.setProperty("--oy", (near ? (y - box.y - box.h / 2) / (box.h / 2 + 34) * 4 : 0) + "px");
    });
  }

  function tick(now) {
    frame = 0;
    var scrolled = window.scrollY, aside = window.scrollX;
    /* The page moved under a pointer that did not: ask once per frame what it
     * rests on now, before anything is written. In the scroll event itself the
     * question would force a layout for every event. */
    if (pointer && scrolled !== under) { aim(document.elementFromPoint(pointer.x, pointer.y)); settleSoon(); }
    under = scrolled;
    mark();
    /* Two lines, not one: a page that rests near a single line would flip the
     * bar at every small move. */
    if (scrolled > 48) pill = true;
    else if (scrolled < 16) pill = false;
    top.classList.toggle("top--pill", pill);
    if (still.matches) return;

    if (pointer) {
      magnets.forEach(place);   /* all reads before the first write */
      lightPanels(pointer.x + aside, pointer.y + scrolled);
      pullButtons(pointer.x + aside, pointer.y + scrolled);
    }
    /* Where the hero holds, the layers part over 200 px and most of it in the
     * first turn of the wheel: a page that holds still and shows little looks
     * stuck. Where the drawing scrolls past, as on a phone, they part evenly. */
    var span = held ? 200 : 360;
    var drawn = scrolled < gone;
    var apart = clamp((scrolled - start) / span, 0, 1);
    if (held) apart = 1 - Math.pow(1 - apart, 3);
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
  rail.addEventListener("focusin", function (event) {
    if (event.target.matches(":focus-visible")) rail.scrollLeft = inNav(event.target);
  });
  /* A card that takes focus on the way back up the page can sit partly under
   * the bar. The scroll padding already allows for the bar. */
  all(".area__link").forEach(function (link) {
    link.addEventListener("focus", function () {
      if (link.matches(":focus-visible")) link.closest(".area").scrollIntoView({ block: "nearest" });
    });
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
  function markBeside() {
    var rows = ships.map(function (ship) { return ship.parentElement.offsetTop; });
    ships.forEach(function (ship, i) {
      var beside = !isOpen(ship) && ships.some(function (other, j) { return rows[i] === rows[j] && isOpen(other); });
      ship.toggleAttribute("data-beside", beside);
    });
  }
  /* The label's place is its place in the layout: its place on the screen moves
   * while the browser still scrolls a focused label into view, and while the
   * panel leans under the pointer. */
  var pageTop = function (el) { var y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
  /* The card changes here and not by the browser after the click: the toggle
   * event comes a frame later, and that frame would show the label hundreds of
   * pixels from where it was pressed. */
  document.addEventListener("click", function (event) {
    var label = event.target.closest(".more > summary");
    if (!label || event.defaultPrevented) return;
    var was = pageTop(label);
    event.preventDefault();
    label.parentElement.open = !label.parentElement.open;
    markBeside();
    var moved = pageTop(label) - was;
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: "instant" });
    /* Only for a label focused from the keyboard, and only as far as needed. A
     * mouse click focuses the label too, and a label that is half under the
     * window's edge must stay where it was clicked. */
    var box = label.getBoundingClientRect();
    if (label.matches(":focus-visible") && (box.top < 0 || box.bottom > window.innerHeight)) {
      label.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
    places.clear();
  });
  /* A card can open without a click: a search in the page, or print. */
  document.addEventListener("toggle", function () {
    markBeside();
    places.clear();
  }, true);
  still.addEventListener("change", function () {
    rest();
    parts.forEach(function (part) { part.el.style.removeProperty("translate"); part.el.style.removeProperty("scale"); });
    queue();
  });
  queue();
  /* Everything is set up. From here on an error somewhere must not turn the page
     back into the scriptless one in the middle of a visit. */
  document.documentElement.dataset.ready = "";
})();
