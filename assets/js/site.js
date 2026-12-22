/* Brightup — Verhalten der Seite. Keine externen Abhängigkeiten, keine Cookies, keine Analyse. */
(function () {
  "use strict";

  var ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Kopfleiste der Startseite: bleibt beim Scrollen sichtbar, über dem Hero durchsichtig, danach dunkel
  var kopf = document.querySelector(".header:not(.header--solid)");
  var hero = document.querySelector(".hero");
  if (kopf && hero) {
    kopf.classList.add("header--fest");
    var geplant = false;
    var faerbe = function () {
      geplant = false;
      kopf.classList.toggle("is-dunkel", hero.getBoundingClientRect().bottom <= kopf.offsetHeight);
    };
    var plane = function () { if (!geplant) { geplant = true; window.requestAnimationFrame(faerbe); } };
    window.addEventListener("scroll", plane, { passive: true });
    window.addEventListener("resize", plane);
    faerbe();
  }

  // Aktiver Bereich im Menü: «Sicher» oder «Wirksam», solange das Kapitel durch die Mitte des Bildes läuft
  var bereichsLinks = document.querySelectorAll(".nav a[data-bereich]");
  if (bereichsLinks.length && "IntersectionObserver" in window) {
    var markiere = function (id) {
      bereichsLinks.forEach(function (a) {
        var an = a.getAttribute("data-bereich") === id;
        a.classList.toggle("is-aktiv", an);
        if (an) { a.setAttribute("aria-current", "true"); } else { a.removeAttribute("aria-current"); }
      });
    };
    var aktiv = null;
    var bereiche = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (en) {
        if (en.isIntersecting) { aktiv = en.target.id; } else if (aktiv === en.target.id) { aktiv = null; }
      });
      markiere(aktiv);
    }, { rootMargin: "-45% 0px -54% 0px" });
    bereichsLinks.forEach(function (a) {
      var ziel = document.getElementById(a.getAttribute("data-bereich"));
      if (ziel) { bereiche.observe(ziel); }
    });
  }

  // Kundenlogos: Pause-Knopf für Tastatur und Touch. Bei reduzierter Bewegung steht das Band still, der Knopf bleibt verborgen
  var band = document.querySelector("[data-logos]");
  var pause = document.querySelector("[data-logos-pause]");
  if (band && pause && !ruhig) {
    pause.hidden = false;
    pause.addEventListener("click", function () {
      var angehalten = band.classList.toggle("is-paused");
      pause.classList.toggle("is-paused", angehalten);
      pause.setAttribute("aria-label", angehalten ? "Laufband fortsetzen" : "Laufband anhalten");
    });
  }

  // Mobile Navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reiter (Vorgehen)
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = root.querySelectorAll("[role=tab]");
    var panels = root.querySelectorAll("[role=tabpanel]");
    function select(id) {
      tabs.forEach(function (t) { t.setAttribute("aria-selected", t.getAttribute("aria-controls") === id ? "true" : "false"); });
      panels.forEach(function (p) { p.hidden = p.id !== id; });
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () { select(t.getAttribute("aria-controls")); });
      t.addEventListener("keydown", function (e) {
        var list = Array.prototype.slice.call(tabs);
        var i = list.indexOf(t);
        if (e.key === "ArrowRight") { list[(i + 1) % list.length].focus(); list[(i + 1) % list.length].click(); }
        if (e.key === "ArrowLeft") { list[(i - 1 + list.length) % list.length].focus(); list[(i - 1 + list.length) % list.length].click(); }
      });
    });
  });

  // Zertifizierungs-Kacheln
  document.querySelectorAll("[data-certs]").forEach(function (root) {
    var tiles = root.querySelectorAll(".cert-tile");
    var name = root.querySelector("[data-cert-name]");
    var title = root.querySelector("[data-cert-title]");
    var text = root.querySelector("[data-cert-text]");
    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () {
        tiles.forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
        tile.setAttribute("aria-pressed", "true");
        name.textContent = tile.getAttribute("data-name");
        title.textContent = tile.getAttribute("data-title");
        text.textContent = tile.getAttribute("data-text");
      });
    });
  });

  // Balken erst füllen, wenn die Karte im Bild ist
  var card = document.querySelector(".erw");
  if (card) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { card.classList.add("is-visible"); io.disconnect(); }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });
      io.observe(card);
    } else {
      card.classList.add("is-visible");
    }
  }

  // Karussell der Cases
  var peek = document.querySelector("[data-peek]");
  if (peek) {
    var track = peek.querySelector(".peek__track");
    var step = function () { var c = track.querySelector(".case"); return c ? c.getBoundingClientRect().width + 20 : 360; };
    var atEnd = function () { return track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; };
    peek.querySelector("[data-prev]").addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    peek.querySelector("[data-next]").addEventListener("click", function () { if (atEnd()) { track.scrollTo({ left: 0, behavior: "smooth" }); } else { track.scrollBy({ left: step(), behavior: "smooth" }); } });
    var paused = false;
    ["mouseenter", "focusin", "touchstart", "pointerdown"].forEach(function (ev) { peek.addEventListener(ev, function () { paused = true; }, { passive: true }); });
    ["mouseleave", "focusout"].forEach(function (ev) { peek.addEventListener(ev, function () { paused = false; }); });
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      setInterval(function () {
        if (paused || document.hidden) { return; }
        if (atEnd()) { track.scrollTo({ left: 0, behavior: "smooth" }); } else { track.scrollBy({ left: step(), behavior: "smooth" }); }
      }, 4500);
    }
  }

  // Das Angebot in drei Phasen: Die Grafik baut sich einmal von links nach rechts auf, sobald sie im Bild ist.
  // Ohne Skript und bei reduzierter Bewegung steht sie sofort vollständig da.
  var phasen = document.querySelector("[data-phasen]");
  var wenigBewegung = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (phasen && !wenigBewegung && "IntersectionObserver" in window) {
    var buehnen = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); buehnen.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    phasen.classList.add("ist-bereit");
    phasen.querySelectorAll(".phase__buehne").forEach(function (b) { buehnen.observe(b); });
  }

  // Jahr in der Fusszeile
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // Video: auf Geräten mit reduzierter Bewegung nicht abspielen
  var video = document.querySelector(".hero__media video");
  if (video && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.pause();
  }
})();
