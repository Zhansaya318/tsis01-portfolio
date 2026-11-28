// main.js — vanilla JS for the portfolio.
// Handles: i18n, language switcher, theme toggle, mobile nav,
// scroll reveal (IntersectionObserver), typed greeting, guitar-string
// divider, timeline draw-on-scroll, card 3D tilt, and the contact form.

(function () {
  "use strict";

  var I18N = window.I18N || {};
  var LANGS = ["en", "kk", "ru"];
  var DEFAULT_LANG = "en";
  var STORAGE_LANG = "portfolio-lang";
  var STORAGE_THEME = "portfolio-theme";

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function isTouch() {
    return window.matchMedia("(hover: none), (pointer: coarse)").matches;
  }

  // ---- i18n ---------------------------------------------------------------

  function getLangFromUrl() {
    var p = new URLSearchParams(window.location.search);
    var l = p.get("lang");
    if (l && LANGS.indexOf(l) !== -1) return l;
    return null;
  }

  function detectLang() {
    var fromUrl = getLangFromUrl();
    if (fromUrl) {
      try { localStorage.setItem(STORAGE_LANG, fromUrl); } catch (e) {}
      return fromUrl;
    }
    try {
      var saved = localStorage.getItem(STORAGE_LANG);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function resolve(dict, path) {
    var parts = path.split(".");
    var cur = dict;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return null;
      cur = cur[parts[i]];
    }
    return cur == null ? null : cur;
  }

  function applyTexts(lang) {
    var dict = I18N[lang] || I18N[DEFAULT_LANG];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var val = resolve(dict, key);
      if (typeof val === "string") {
        if (nodes[i].tagName === "INPUT" || nodes[i].tagName === "TEXTAREA") {
          if (nodes[i].hasAttribute("data-i18n-ph")) {
            nodes[i].setAttribute("placeholder", val);
          } else {
            nodes[i].value = val;
          }
        } else if (nodes[i].tagName === "META") {
          nodes[i].setAttribute("content", val);
        } else {
          nodes[i].textContent = val;
        }
      }
    }
    // placeholders
    var phs = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phs.length; j++) {
      var pkey = phs[j].getAttribute("data-i18n-ph");
      var pval = resolve(dict, pkey);
      if (typeof pval === "string") phs[j].setAttribute("placeholder", pval);
    }
    // aria-labels
    var ars = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ars.length; k++) {
      var akey = ars[k].getAttribute("data-i18n-aria");
      var aval = resolve(dict, akey);
      if (typeof aval === "string") ars[k].setAttribute("aria-label", aval);
    }
    // <html lang>, title, meta description
    document.documentElement.lang = lang;
    var pageKey = document.body.getAttribute("data-page");
    var titleEl = document.querySelector("title");
    if (pageKey && titleEl) {
      var titleVal = resolve(dict, "page." + pageKey + ".title");
      if (titleVal) document.title = titleVal;
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (pageKey && metaDesc) {
      var descVal = resolve(dict, "page." + pageKey + ".desc");
      if (descVal) metaDesc.setAttribute("content", descVal);
    }
    // active language button
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var m = 0; m < btns.length; m++) {
      var b = btns[m];
      if (b.getAttribute("data-lang-btn") === lang) {
        b.setAttribute("aria-current", "true");
        b.classList.add("is-active");
      } else {
        b.removeAttribute("aria-current");
        b.classList.remove("is-active");
      }
    }
  }

  function setLang(lang, push) {
    if (LANGS.indexOf(lang) === -1) lang = DEFAULT_LANG;
    try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) {}
    // smooth crossfade of translatable content
    var root = document.body;
    var animated = !reduceMotion();
    if (animated) {
      root.classList.add("is-fading");
    }
    var finish = function () {
      applyTexts(lang);
      if (animated) {
        requestAnimationFrame(function () {
          root.classList.remove("is-fading");
        });
      }
    };
    if (animated) {
      setTimeout(finish, 160);
    } else {
      finish();
    }
    // URL update
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    if (push) {
      window.history.pushState({ lang: lang }, "", url.toString());
    } else {
      window.history.replaceState({ lang: lang }, "", url.toString());
    }
  }

  function initLangSwitcher() {
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.addEventListener("click", function () {
          setLang(b.getAttribute("data-lang-btn"), true);
        });
      })(btns[i]);
    }
    window.addEventListener("popstate", function () {
      applyTexts(detectLang());
    });
  }

  // ---- theme --------------------------------------------------------------

  function detectTheme() {
    try {
      var t = localStorage.getItem(STORAGE_THEME);
      if (t === "light" || t === "dark") return t;
    } catch (e) {}
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btns = document.querySelectorAll("[data-theme-btn]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function initTheme() {
    applyTheme(detectTheme());
    var btns = document.querySelectorAll("[data-theme-btn]");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.addEventListener("click", function () {
          var cur = document.documentElement.getAttribute("data-theme");
          var next = cur === "dark" ? "light" : "dark";
          try { localStorage.setItem(STORAGE_THEME, next); } catch (e) {}
          applyTheme(next);
        });
      })(btns[i]);
    }
  }

  // ---- mobile nav ---------------------------------------------------------

  function initNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-menu]");
    if (!toggle || !menu) return;
    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.classList.remove("is-open");
    }
    function open() {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.classList.add("is-open");
    }
    toggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) close(); else open();
    });
    var links = menu.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", close);
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) close();
    });
  }

  // ---- scroll reveal ------------------------------------------------------

  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) items[i].classList.add("is-visible");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("is-visible");
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.12 });
    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  }

  // ---- typed greeting -----------------------------------------------------

  function initTyping() {
    var el = document.querySelector("[data-typed]");
    if (!el) return;
    var dict = I18N[detectLang()] || I18N[DEFAULT_LANG];
    var words = [dict.hero.greeting1, dict.hero.greeting2, dict.hero.greeting3];
    if (reduceMotion()) {
      el.textContent = words[0];
      return;
    }
    var wi = 0, ci = 0, deleting = false;
    el.classList.add("is-typing");
    function tick() {
      var word = words[wi];
      if (!deleting) {
        ci++;
        el.textContent = word.slice(0, ci);
        if (ci >= word.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
        setTimeout(tick, 110);
      } else {
        ci--;
        el.textContent = word.slice(0, ci);
        if (ci <= 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          setTimeout(tick, 360);
          return;
        }
        setTimeout(tick, 60);
      }
    }
    setTimeout(tick, 500);
  }

  // ---- timeline draw on scroll --------------------------------------------

  function initTimeline() {
    var line = document.querySelector("[data-timeline-line]");
    var track = document.querySelector("[data-timeline-track]");
    if (!line || !track) return;
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      line.style.height = "100%";
      var pts = document.querySelectorAll("[data-timeline-point]");
      for (var i = 0; i < pts.length; i++) pts[i].classList.add("is-visible");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          track.classList.add("is-growing");
          io.unobserve(track);
        }
      }
    }, { threshold: 0.1 });
    io.observe(track);
    var points = document.querySelectorAll("[data-timeline-point]");
    var pio = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("is-visible");
          pio.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.4 });
    for (var k = 0; k < points.length; k++) pio.observe(points[k]);
  }

  // ---- card 3D tilt (desktop only) ----------------------------------------

  function initTilt() {
    if (isTouch() || reduceMotion()) return;
    var cards = document.querySelectorAll("[data-tilt]");
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            "perspective(700px) rotateY(" + (px * 7).toFixed(2) + "deg) rotateX(" +
            (py * -7).toFixed(2) + "deg)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      })(cards[i]);
    }
  }

  // ---- contact form -------------------------------------------------------

  function initForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var status = form.querySelector("[data-form-status]");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(name, msg) {
      var field = form.querySelector('[data-field="' + name + '"]');
      if (!field) return;
      field.setAttribute("data-error", "true");
      var err = field.querySelector("[data-error-msg]");
      if (err) err.textContent = msg;
      var input = field.querySelector("input, textarea");
      if (input) input.setAttribute("aria-invalid", "true");
    }
    function clearError(name) {
      var field = form.querySelector('[data-field="' + name + '"]');
      if (!field) return;
      field.removeAttribute("data-error");
      var input = field.querySelector("input, textarea");
      if (input) input.removeAttribute("aria-invalid");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = I18N[detectLang()] || I18N[DEFAULT_LANG];
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var ok = true;
      clearError("name"); clearError("email"); clearError("message");
      if (!name.value.trim()) { setError("name", dict.form.errName); ok = false; }
      if (!email.value.trim()) { setError("email", dict.form.errEmail); ok = false; }
      else if (!emailRe.test(email.value.trim())) { setError("email", dict.form.errEmailInvalid); ok = false; }
      if (!message.value.trim()) { setError("message", dict.form.errMessage); ok = false; }
      if (!ok) return;
      if (status) {
        status.textContent = dict.form.success;
        status.classList.add("is-visible");
      }
      var subject = encodeURIComponent("Portfolio contact — " + name.value.trim());
      var body = encodeURIComponent(message.value.trim() + "\n\n— " + name.value.trim() + " <" + email.value.trim() + ">");
      window.location.href = "mailto:zhansayaamanbay3118@gmail.com?subject=" + subject + "&body=" + body;
    });

    var inputs = form.querySelectorAll("input, textarea");
    for (var i = 0; i < inputs.length; i++) {
      (function (input) {
        input.addEventListener("input", function () {
          var f = input.closest("[data-field]");
          if (f) f.removeAttribute("data-error");
          input.removeAttribute("aria-invalid");
        });
      })(inputs[i]);
    }
  }

  // ---- active nav link ----------------------------------------------------

  function markActiveNav() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll("[data-nav-link]");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href");
      if (href === path) {
        links[i].setAttribute("aria-current", "page");
        links[i].classList.add("is-active");
      }
    }
  }

  // ---- boot ---------------------------------------------------------------

  function init() {
    var lang = detectLang();
    applyTexts(lang);
    initLangSwitcher();
    initTheme();
    initNav();
    markActiveNav();
    initReveal();
    initTyping();
    initTimeline();
    initTilt();
    initForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
