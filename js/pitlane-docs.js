/* Pitlane docs: highlight the section you're reading in "On this page",
   and show a "Contents" button once the list has scrolled out of view. */
(function () {
  var toc = document.getElementById("contents");
  if (!toc) return;
  var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  var top = document.querySelector("[data-docs-top]");
  if (top) top.hidden = false;

  function update() {
    var line = window.innerHeight * 0.3, current = -1;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i] && targets[i].getBoundingClientRect().top <= line) current = i;
    }
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (top) top.classList.toggle("is-shown", toc.getBoundingClientRect().bottom < 0);
  }
  var queued = false;
  window.addEventListener("scroll", function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
