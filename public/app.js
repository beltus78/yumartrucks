/* GA4: count every WhatsApp click (wa.me / api.whatsapp.com links, and window.trackWhatsApp() for buttons that open WhatsApp from code). Never blocks the click. */
(function(){if(window.__waTrack)return;window.__waTrack=1;window.trackWhatsApp=function(u,t){try{if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{link_url:String(u||'').split('?')[0],link_text:String(t||'').trim().slice(0,60),page_path:location.pathname,transport_type:'beacon'})}catch(e){}};document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/wa\.me\/|whatsapp\.com\/|^whatsapp:/i.test(h))window.trackWhatsApp(h,a.innerText||a.getAttribute('aria-label'))},true)})();
/* GA4 lead events: when a form POST to one of these endpoints succeeds, send generate_lead / sign_up. Never blocks or changes the request. */
(function () {
  var MAP = { "/api/quote": ["generate_lead", "quote"], "/api/contact": ["generate_lead", "contact"], "/api/wholesale": ["generate_lead", "wholesale"], "/api/order": ["generate_lead", "order"], "/api/signup": ["sign_up", "account"] };
  var f = window.fetch;
  if (!f || f.__leadEvents) return;
  var w = function (input, init) {
    var p = f.apply(this, arguments);
    try {
      var u = new URL(typeof input === "string" ? input : input.url, location.href);
      var e = MAP[u.pathname];
      var m = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (e && m === "POST" && u.origin === location.origin) {
        p.then(function (r) {
          if (r.ok && typeof window.gtag === "function") window.gtag("event", e[0], e[0] === "sign_up" ? { method: "email" } : { lead_type: e[1] });
        }, function () {});
      }
    } catch (_) {}
    return p;
  };
  w.__leadEvents = true;
  window.fetch = w;
})();
/* Yumar Trucks — quote list, filters, gallery, quote and contact forms. No dependencies. */
(function () {
  var KEY = "yt-quote", MAX = 500;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var D = window.__D || {}, ITEMS = D.items || {};
  var escH = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var usd = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"), o = {}; if (v && typeof v === "object" && !Array.isArray(v)) for (var k in v) { var q = Math.floor(+v[k]); if (q > 0) o[k] = Math.min(q, MAX); } return o; } catch (e) { return {}; }
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} count(true); }
  function count(bump) {
    var n = Object.keys(read()).length;
    $$("[data-qcount]").forEach(function (b) { b.textContent = n || ""; });
    if (bump) { var h = $(".hd-quote"); if (h) { h.classList.remove("bump"); void h.offsetWidth; h.classList.add("bump"); } }
  }
  count(false);

  var toastEl;
  function toast(html) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = html; toastEl.classList.add("on");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, 3800);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var b = t.closest && t.closest("[data-add]");
    if (b) {
      var slug = b.getAttribute("data-add"), o = read(), q = 1;
      if (b.hasAttribute("data-withqty")) { var qi = $("[data-qty]"); q = Math.max(1, Math.min(MAX, Math.floor(+(qi && qi.value) || 1))); }
      o[slug] = Math.min(MAX, (o[slug] || 0) + q); write(o);
      b.classList.add("done"); var old = b.textContent; b.textContent = "Added ✓"; setTimeout(function () { b.classList.remove("done"); b.textContent = old; }, 1600);
      toast('Added to your quote list. <a href="/quote">Request quote →</a>');
      renderList();
      return;
    }
    var qb = t.closest && t.closest("[data-q]");
    if (qb) {
      var inp = qb.parentNode.querySelector("input");
      var min = +inp.min || 1, max = +inp.max || MAX;
      inp.value = Math.max(min, Math.min(max, (Math.floor(+inp.value) || 0) + (+qb.getAttribute("data-q"))));
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    var rm = t.closest && t.closest("[data-rm]");
    if (rm) { var o2 = read(); delete o2[rm.getAttribute("data-rm")]; write(o2); renderList(); return; }
    var g = t.closest && t.closest("[data-gal-src]");
    if (g) {
      var main = $("[data-gal-main]"); if (main) { main.style.opacity = 0; setTimeout(function () { main.src = g.getAttribute("data-gal-src"); main.style.opacity = 1; }, 150); }
      $$("[data-gal-src]").forEach(function (x) { x.removeAttribute("aria-current"); }); g.setAttribute("aria-current", "true");
      return;
    }
    var bur = t.closest && t.closest("[data-burger]");
    if (bur) { var open = document.body.classList.toggle("nav-open"); bur.setAttribute("aria-expanded", open ? "true" : "false"); }
  });

  // ---------- listing filters ----------
  var f = $("[data-filters]"), list = $("[data-list]");
  if (f && list) {
    var cards = $$("[data-p]", list), out = $("[data-count-out]", f), empty = $("[data-empty]");
    var norm = function (s) { return s.toLowerCase().replace(/[\s.\/′'-]/g, ""); };
    var param = new URLSearchParams(location.search).get("cat");
    if (param) { var r0 = f.querySelector('input[name=cat][value="' + param + '"]'); if (r0) r0.checked = true; }
    var apply = function () {
      var q = norm(f.elements.q.value || ""), catEl = f.querySelector("input[name=cat]:checked") || f.elements.cat, cat = catEl ? catEl.value : "", sort = f.elements.sort.value, n = 0;
      cards.forEach(function (c) { var ok = (!q || norm(c.dataset.q).indexOf(q) >= 0) && (!cat || c.dataset.cat === cat); c.hidden = !ok; if (ok) { n++; c.classList.add("in"); } });
      var sorted = cards.slice();
      if (sort) sorted.sort(function (a, b) { var pa = +a.dataset.price || (sort === "lo" ? 1e12 : -1), pb = +b.dataset.price || (sort === "lo" ? 1e12 : -1); return sort === "lo" ? pa - pb : pb - pa; });
      sorted.forEach(function (c) { list.appendChild(c); });
      out.textContent = n + (n === 1 ? " item" : " items");
      if (empty) empty.hidden = n > 0;
    };
    f.addEventListener("input", apply); f.addEventListener("change", apply); apply();
  }

  // ---------- quote list ----------
  var ql = $("[data-qlist]"), qt = $("[data-qtotal]");
  function renderList() {
    if (!ql) return;
    var o = read(), keys = Object.keys(o).filter(function (k) { return ITEMS[k]; }), total = 0, unpriced = 0;
    var emptyMsg = $("[data-qempty]", ql);
    $$(".qrow", ql).forEach(function (r) { r.remove(); });
    if (emptyMsg) emptyMsg.hidden = keys.length > 0;
    keys.forEach(function (k) {
      var t = ITEMS[k], row = document.createElement("div"); row.className = "qrow";
      if (t.p) total += t.p * o[k]; else unpriced++;
      row.innerHTML = (t.i ? '<img src="' + t.i + '" alt="" width="64" height="48">' : '<span class="qart">YUMAR</span>') +
        "<span><b>" + escH(t.n) + "</b><small>" + (t.p ? usd(t.p) + " each" : "Price on request") + " · " + escH(t.c) + '</small></span><span class="qty"><button type="button" data-q="-1" aria-label="Less">−</button><input type="number" min="1" max="' + MAX + '" value="' + o[k] + '" data-slug="' + k + '" aria-label="Quantity"><button type="button" data-q="1" aria-label="More">+</button></span><button type="button" class="rm" data-rm="' + k + '" aria-label="Remove">×</button>';
      ql.appendChild(row);
    });
    if (qt) { qt.hidden = !total; qt.textContent = "Listed total: " + usd(total) + (unpriced ? " + " + unpriced + " item" + (unpriced > 1 ? "s" : "") + " on request" : ""); }
  }
  if (ql) {
    renderList();
    ql.addEventListener("input", function (e) {
      var i = e.target; if (!i.dataset || !i.dataset.slug) return;
      var o = read(), v = Math.floor(+i.value); if (v > 0) { o[i.dataset.slug] = Math.min(MAX, v); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (x) {} renderTotal(); }
    });
  }
  function renderTotal() { if (!qt) return; var o = read(), total = 0, un = 0; Object.keys(o).forEach(function (k) { var t = ITEMS[k]; if (!t) return; if (t.p) total += t.p * o[k]; else un++; }); qt.hidden = !total; qt.textContent = "Listed total: " + usd(total) + (un ? " + " + un + " item" + (un > 1 ? "s" : "") + " on request" : ""); }

  // ---------- forms ----------
  function post(form, url, data, onOk) {
    var err = $("[data-err]", form), btn = $("button[type=submit]", form), label = btn.textContent;
    err.hidden = true; btn.disabled = true; btn.textContent = "Sending…";
    fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) { if (j && j.ok) onOk(j); else throw new Error((j && j.error) || "Something went wrong. Please try again."); })
      .catch(function (e) { err.textContent = e.message; err.hidden = false; btn.disabled = false; btn.textContent = label; err.scrollIntoView({ block: "center", behavior: "smooth" }); });
  }
  function formData(form) { var o = {}; $$("input,select,textarea", form).forEach(function (el) { if (!el.name) return; o[el.name] = el.type === "checkbox" ? el.checked : el.value; }); return o; }
  function valid(form) {
    var bad = $$("[required]", form).filter(function (el) { return !el.value.trim() || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)); });
    $$("[required]", form).forEach(function (el) { el.classList.toggle("bad", bad.indexOf(el) >= 0); });
    if (bad.length) { var err = $("[data-err]", form); err.textContent = "Please fill in the highlighted fields" + (bad.some(function (x) { return x.type === "email" && x.value.trim(); }) ? " (check the email address)." : "."); err.hidden = false; bad[0].focus(); return false; }
    return true;
  }

  var qf = $("[data-quote]");
  if (qf) {
    var qp = new URLSearchParams(location.search), bs = qp.get("brand"), BR = D.brands || {}, it = qp.get("item"), cs = qp.get("cat"), CT = D.cats || {};
    if (bs && BR[bs] && !qf.elements.other.value) qf.elements.other.value = "I'm looking for a " + BR[bs] + " truck — model: , year range: , engine: , axles: , body: ";
    // Prefill from "Request a quote" buttons: ?item=<slug> puts the item on the list, ?cat=<slug> starts the description.
    if (it && ITEMS[it]) { var oi = read(); if (!oi[it]) { oi[it] = 1; try { localStorage.setItem(KEY, JSON.stringify(oi)); } catch (x) {} count(false); renderList(); } }
    if (cs && CT[cs] && !qf.elements.other.value) qf.elements.other.value = "I'm interested in " + CT[cs].toLowerCase() + ": ";
  }
  if (qf) qf.addEventListener("submit", function (e) {
    e.preventDefault();
    var er = $("[data-err]", qf), reach = $$("[data-reach]", qf), em = qf.elements.email;
    var okReach = reach.some(function (el) { return el.value.trim(); }), badEmail = em.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim());
    if (!valid(qf)) return;
    reach.forEach(function (el) { el.classList.toggle("bad", !okReach); }); em.classList.toggle("bad", !!badEmail);
    if (!okReach) { er.textContent = "Please add your email or phone / WhatsApp number so we can send your quote."; er.hidden = false; reach[0].focus(); return; }
    if (badEmail) { er.textContent = "Please check your email address (or leave it empty and use phone / WhatsApp)."; er.hidden = false; em.focus(); return; }
    var d = formData(qf); d.items = read();
    if (!Object.keys(d.items).length && !(d.other || "").trim() && !(d.message || "").trim()) { er.textContent = "Please tell us what you need — add an item to your list or describe it in the box."; er.hidden = false; qf.elements.other.classList.add("bad"); qf.elements.other.focus(); return; }
    qf.elements.other.classList.remove("bad");
    // Short pause before leaving the page so the GA4 lead event can be sent.
    post(qf, "/api/quote", d, function (j) { try { localStorage.removeItem(KEY); } catch (x) {} setTimeout(function () { location.href = "/thanks?n=" + encodeURIComponent(j.requestNumber || ""); }, 400); });
  });

  var cf = $("[data-contact]");
  if (cf) cf.addEventListener("submit", function (e) {
    e.preventDefault(); if (!valid(cf)) return;
    post(cf, "/api/contact", formData(cf), function () { cf.reset(); $("[data-ok]", cf).hidden = false; var b = $("button[type=submit]", cf); b.disabled = false; b.textContent = "Send message"; });
  });
})();
