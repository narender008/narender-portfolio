/* Hallmark microinteraction · number reveal.
 *
 * The only script on this page. Every figure already carries its final value in
 * the HTML, so with JS disabled — or with reduced motion requested — the page is
 * complete and correct; this only replays the count on first viewport entry.
 * The animated span is aria-hidden and shadowed by a visually-hidden literal,
 * so assistive tech never reads a partial number.
 */
(function () {
  "use strict";

  var targets = document.querySelectorAll("[data-count-to]");
  if (!targets.length) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !("IntersectionObserver" in window)) return;

  var DURATION = 1200;
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 4); };

  function format(value, decimals) {
    return value.toFixed(decimals);
  }

  function run(el) {
    var to = parseFloat(el.dataset.countTo);
    var decimals = parseInt(el.dataset.countDecimals, 10) || 0;
    if (!isFinite(to)) return;

    var final = format(to, decimals);
    var started = null;

    function frame(now) {
      if (started === null) started = now;
      var t = Math.min((now - started) / DURATION, 1);
      el.textContent = format(to * easeOut(t), decimals);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = final;
      }
    }

    el.textContent = format(0, decimals);
    requestAnimationFrame(frame);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      run(entry.target);
    });
  }, { threshold: 0.6 });

  targets.forEach(function (el) { observer.observe(el); });
})();
