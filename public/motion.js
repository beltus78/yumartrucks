/* Yumar — "heavy-duty motion": hazard stripes roll in, crane hooks drop, headlines lift word by word,
   numbers count up, hero photos pan (Ken Burns), the steps line fills as you scroll. No dependencies. */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // split headlines into words
  $$("[data-split]").forEach(function (el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span"); w.className = "w";
            var s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    })(el);
  });

  // stagger children
  $$("[data-stagger]").forEach(function (g) { $$("[data-reveal]", g).forEach(function (c, i) { c.style.setProperty("--d", Math.min(i, 8) * 90 + "ms"); }); });

  // count-up
  function count(el) {
    var to = +el.getAttribute("data-count"), from = to > 1900 ? to - 40 : 0, t0 = null, dur = 1400;
    if (reduce || !to) { el.textContent = to.toLocaleString("en-US"); return; }
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      var v = Math.round(from + (to - from) * e); el.textContent = to > 1900 ? String(v) : v.toLocaleString("en-US"); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  var targets = $$("[data-reveal],[data-split],[data-hook],[data-haz],[data-count]");
  if (!("IntersectionObserver" in window) || reduce) {
    targets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; el.classList.add("in"); io.unobserve(el);
        if (el.hasAttribute("data-count")) count(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // hero slideshow (Ken Burns cross-fade)
  var slides = $$(".hero-bg .kb");
  if (slides.length > 1 && !reduce) {
    var cur = 0;
    setInterval(function () {
      var next = (cur + 1) % slides.length;
      if (slides[next].loading === "lazy") slides[next].loading = "eager";
      slides[cur].classList.remove("on");
      void slides[next].offsetWidth; slides[next].classList.add("on"); cur = next;
    }, 6500);
  }

  // header shadow + steps progress line
  var hd = document.querySelector("[data-hd]"), steps = $$("[data-steps]"), ticking = false;
  function onScroll() {
    ticking = false;
    if (hd) hd.classList.toggle("scrolled", scrollY > 10);
    steps.forEach(function (s) {
      var r = s.getBoundingClientRect(), vh = innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.75 - r.top) / (r.height || 1)));
      s.style.setProperty("--p", p.toFixed(3));
    });
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
