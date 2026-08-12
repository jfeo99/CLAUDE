(function () {
  "use strict";

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "]", e); }
  }

  /* ---------- nav ---------- */
  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var links = document.querySelector("[data-nav-links]");
    if (!toggle || !links) return;
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- smooth anchor scroll (native) ---------- */
  function initSmoothAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var navOffset = 90;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - navOffset,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    });
  }

  /* ---------- mouse-reactive hero gradient ---------- */
  function initHeroGradient() {
    var hero = document.querySelector("[data-hero-gradient]");
    if (!hero) return;
    var reduced = matchMedia("(hover: none)").matches;
    if (reduced) return;
    var raf = null;
    document.addEventListener("mousemove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var x = (e.clientX / window.innerWidth) * 100;
        var y = (e.clientY / window.innerHeight) * 100;
        hero.style.setProperty("--mx", x + "%");
        hero.style.setProperty("--my", y + "%");
        raf = null;
      });
    });
  }

  /* ---------- scroll reveal ---------- */
  function initReveals() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -2% 0px" });
    els.forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ---------- episode / hero player fake progress ---------- */
  function initPlayer() {
    document.querySelectorAll("[data-play-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var playing = btn.getAttribute("data-playing") === "true";
        btn.setAttribute("data-playing", playing ? "false" : "true");
        btn.innerHTML = playing ? btn.dataset.iconPlay : btn.dataset.iconPause;
      });
    });
  }

  /* ---------- blog filter ---------- */
  function initBlogFilter() {
    var pills = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll("[data-post-card]");
    if (!pills.length || !cards.length) return;
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (p) { p.classList.remove("is-active"); });
        pill.classList.add("is-active");
        var cat = pill.dataset.filter;
        cards.forEach(function (card) {
          var show = cat === "todos" || card.dataset.category === cat;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- newsletter form (demo) ---------- */
  function initNewsletterForm() {
    document.querySelectorAll("[data-newsletter-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        var btn = form.querySelector("button");
        var original = btn.textContent;
        btn.textContent = "¡Gracias! ✓";
        btn.disabled = true;
        form.reset();
        setTimeout(function () { btn.textContent = original; btn.disabled = false; }, 3200);
      });
    });
  }

  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var note = form.querySelector("[data-form-note]");
      form.querySelectorAll("input, textarea, select").forEach(function (f) { f.disabled = true; });
      if (note) note.textContent = "Mensaje enviado. Te responderemos pronto.";
    });
  }

  /* ---------- ScrollTrigger fade for section titles (optional polish) ---------- */
  function initScrollTrigger() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray("[data-parallax]").forEach(function (el) {
      gsap.to(el, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    });
  }

  function boot() {
    safe(initNav, "initNav");
    safe(initSmoothAnchors, "initSmoothAnchors");
    safe(initHeroGradient, "initHeroGradient");
    safe(initReveals, "initReveals");
    safe(initPlayer, "initPlayer");
    safe(initBlogFilter, "initBlogFilter");
    safe(initNewsletterForm, "initNewsletterForm");
    safe(initContactForm, "initContactForm");
    safe(initScrollTrigger, "initScrollTrigger");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
