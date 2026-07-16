/*
 * main.js — вся логика сайта ТОО «Степное»
 * --------------------------------------------------------------------------
 *  1. CONFIG          — настройки (язык по умолчанию)
 *  2. i18n            — переключение языка, подстановка текстов, динамические списки
 *  4. Навигация       — клики (точки, меню, карточки) + плавный скролл
 *  5. Активная секция — подсветка меню/точек (IntersectionObserver)
 *  6. Reveal          — анимация появления секций
 *  7. Счётчики        — анимация чисел «в цифрах»
 *  8. Бургер-меню     — открытие/закрытие
 *  9. Шапка           — фон при прокрутке
 * --------------------------------------------------------------------------
 */
(function () {
  "use strict";

  /* ===================== 1. CONFIG ===================== */
  const CONFIG = {
    defaultLang: "ru",
    storageKey: "stepnoe_lang"
  };

  const supportedLangs = ["kz", "ru", "en"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const snap = document.getElementById("snap");
  const sections = Array.from(document.querySelectorAll(".section"));

  /* ===================== 2. I18N ===================== */

  // Достаёт значение по ключу с точками: "intro.stats.years.label"
  function resolve(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function getCurrentLang() {
    const saved = localStorage.getItem(CONFIG.storageKey);
    return supportedLangs.indexOf(saved) !== -1 ? saved : CONFIG.defaultLang;
  }

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    // textContent по data-i18n
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = resolve(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    // атрибуты по data-i18n-attr="alt:ключ,aria-label:ключ"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
        const parts = pair.split(":");
        const attr = parts[0] && parts[0].trim();
        const key = parts[1] && parts[1].trim();
        if (!attr || !key) return;
        const value = resolve(dict, key);
        if (typeof value === "string") el.setAttribute(attr, value);
      });
    });

    // Уже отрисованные счётчики — обновить префикс под новый язык
    document.querySelectorAll(".stat__num").forEach(function (el) {
      if (el.dataset.done !== "1") return;
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      const target = parseInt(el.getAttribute("data-target"), 10) || 0;
      const text = el.hasAttribute("data-plain") ? String(target) : target.toLocaleString("ru-RU");
      el.textContent = prefix + text + suffix;
    });

    renderDynamic(dict);
    updateContactLinks(dict);

    // <html lang>, заголовок вкладки, активная кнопка языка
    document.documentElement.lang = lang;
    const title = resolve(dict, "meta.title");
    if (title) document.title = title;

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    localStorage.setItem(CONFIG.storageKey, lang);
  }

  // Списки и карточки, которые строятся из массивов в translations
  function renderDynamic(dict) {
    // Таймлайн истории
    const timeline = document.getElementById("timeline");
    if (timeline && Array.isArray(dict.history.timeline)) {
      timeline.innerHTML = dict.history.timeline.map(function (item) {
        return (
          '<li class="timeline__item">' +
            '<span class="timeline__year">' + escapeHtml(item.year) + "</span>" +
            '<span class="timeline__text">' + escapeHtml(item.text) + "</span>" +
          "</li>"
        );
      }).join("");
    }

    // Источники истории
    const sources = document.getElementById("sources");
    if (sources && Array.isArray(dict.history.sources)) {
      sources.innerHTML = dict.history.sources.map(function (s) {
        return (
          '<li class="sources__item">' +
            '<a class="sources__link" href="' + encodeURI(s.url || "#") +
              '" target="_blank" rel="noopener noreferrer">' + escapeHtml(s.text) + "</a>" +
          "</li>"
        );
      }).join("");
    }

    // Карточки культур
    const cropsGrid = document.getElementById("cropsGrid");
    if (cropsGrid && Array.isArray(dict.crops.items)) {
      cropsGrid.innerHTML = dict.crops.items.map(function (c) {
        const info = c.info
          ? '<p class="crop-card__info">' + escapeHtml(c.info) + "</p>"
          : "";
        return (
          '<figure class="crop-card">' +
            '<div class="crop-card__media">' +
              '<img src="' + encodeURI(c.img || "assets/images/placeholder.svg") +
                '" alt="' + escapeHtml(c.name || "") + '" loading="lazy" />' +
            "</div>" +
            '<figcaption class="crop-card__name">' + escapeHtml(c.name || "") + "</figcaption>" +
            info +
          "</figure>"
        );
      }).join("");
    }

    // Карточки животных
    const livestockGrid = document.getElementById("livestockGrid");
    if (livestockGrid && Array.isArray(dict.livestock.items)) {
      livestockGrid.innerHTML = dict.livestock.items.map(function (a) {
        const info = a.info
          ? '<p class="crop-card__info">' + escapeHtml(a.info) + "</p>"
          : "";
        const sup = a.note
          ? '<sup class="breed-ref">' + escapeHtml(String(a.note)) + "</sup>"
          : "";
        const count = a.count
          ? '<span class="livestock-card__count">' + escapeHtml(a.count) +
              (a.unit ? '<small>' + escapeHtml(a.unit) + "</small>" : "") +
            "</span>"
          : "";
        const breed = a.breed
          ? '<span class="livestock-card__breed">' + escapeHtml(a.breed) + sup + "</span>"
          : "";
        return (
          '<figure class="crop-card livestock-card">' +
            '<div class="crop-card__media">' +
              count +
              '<img src="' + encodeURI(a.img || "assets/images/placeholder.svg") +
                '" alt="' + escapeHtml(a.name || "") + '" loading="lazy" />' +
            "</div>" +
            '<figcaption class="crop-card__name">' + escapeHtml(a.name || "") + breed + "</figcaption>" +
            info +
          "</figure>"
        );
      }).join("");
    }

    // Сноска о породе
    const livestockNote = document.getElementById("livestockNote");
    if (livestockNote) {
      if (dict.livestock.note) {
        const t = dict.livestock.noteTitle
          ? '<h3 class="breed-note__title">' + escapeHtml(dict.livestock.noteTitle) + "</h3>"
          : "";
        livestockNote.innerHTML = t + '<p class="breed-note__text">' + escapeHtml(dict.livestock.note) + "</p>";
      } else {
        livestockNote.innerHTML = "";
      }
    }

    // Карточки публикаций руководителя
    const pubs = document.getElementById("pubs");
    if (pubs && Array.isArray(dict.director.pubs)) {
      const readMore = dict.director.readMore || "→";
      pubs.innerHTML = dict.director.pubs.map(function (p) {
        return (
          '<article class="pub">' +
            '<h4 class="pub__title">' + escapeHtml(p.title) + "</h4>" +
            '<span class="pub__source">' + escapeHtml(p.source) + "</span>" +
            '<a class="pub__link" href="' + encodeURI(p.url || "#") +
              '" target="_blank" rel="noopener noreferrer">' + escapeHtml(readMore) + "</a>" +
          "</article>"
        );
      }).join("");
    }
  }

  // Делаем телефон/whatsapp/email кликабельными (href из текста перевода)
  function updateContactLinks(dict) {
    const c = dict.contacts || {};
    const phoneDigits = (c.phone || "").replace(/[^\d+]/g, "");
    setHref("contactPhone", phoneDigits ? "tel:" + phoneDigits : "#");
    const waDigits = (c.whatsapp || "").replace(/[^\d]/g, "");
    setHref("contactWhatsapp", waDigits ? "https://wa.me/" + waDigits : "#");
  }

  function setHref(id, href) {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", href);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ===================== 3. ПЫЛЬ У ТРАКТОРА ===================== */
  // Генерируем небольшие частицы пыли в нижне-центральной зоне (у колёс).
  // Параметры рандомизированы и передаются в CSS через переменные.
  function buildDust() {
    const box = document.getElementById("heroDust");
    if (!box || reduceMotion) return; // при reduced-motion пыль не создаём
    const COUNT = 24;
    const rnd = function (min, max) { return min + Math.random() * (max - min); };
    let html = "";
    for (let i = 0; i < COUNT; i++) {
      const size = rnd(5, 16);                  // размер, px
      const x = rnd(26, 74);                    // позиция по горизонтали, % (зона трактора)
      const y = rnd(4, 28);                     // старт от низа, %
      const dx = rnd(-110, 130);                // снос вбок (ветер), px
      const dy = -rnd(80, 210);                 // подъём вверх, px
      const dur = rnd(5, 12);                   // длительность, с
      const delay = -rnd(0, 12);                // отрицательная задержка — разнобой фаз
      const maxOp = rnd(0.25, 0.6);             // макс. прозрачность
      html +=
        '<span class="dust" style="' +
          "--size:" + size.toFixed(1) + "px;" +
          "--x:" + x.toFixed(1) + "%;" +
          "--y:" + y.toFixed(1) + "%;" +
          "--dx:" + dx.toFixed(0) + "px;" +
          "--dy:" + dy.toFixed(0) + "px;" +
          "--dur:" + dur.toFixed(1) + "s;" +
          "--delay:" + delay.toFixed(1) + "s;" +
          "--max-op:" + maxOp.toFixed(2) +
        '"></span>';
    }
    box.innerHTML = html;
  }

  /* ===================== 3c. СОЛНЕЧНЫЕ ЗАЙЧИКИ (световые блики) ===================== */
  // Мягкие световые пятнышки, которые плавно дрейфуют и мерцают, как блики на солнце.
  // Смещены к левой части кадра (там, где на фото садится солнце).
  function buildGlints() {
    const box = document.getElementById("heroGlints");
    if (!box || reduceMotion) return; // при reduced-motion блики не создаём
    const COUNT = 18;
    const rnd = function (min, max) { return min + Math.random() * (max - min); };
    let html = "";
    for (let i = 0; i < COUNT; i++) {
      const size = rnd(6, 28);                  // размер блика, px
      // смещение к левой/центральной части и к небу
      const x = Math.pow(Math.random(), 1.4) * 78 + 4;  // % (чаще слева)
      const y = rnd(8, 72);                     // % сверху (чаще в небе)
      const dx = rnd(-50, 70);                  // дрейф вбок, px
      const dy = rnd(-40, 40);                  // дрейф по вертикали, px
      const dur = rnd(6, 13);                   // длительность цикла, с
      const delay = -rnd(0, 13);                // разнобой фаз
      const maxOp = rnd(0.25, 0.7);             // макс. яркость
      const warm = Math.random() > 0.5;         // часть бликов тёплые (золотистые)
      html +=
        '<span class="glint' + (warm ? " glint--warm" : "") + '" style="' +
          "--size:" + size.toFixed(1) + "px;" +
          "left:" + x.toFixed(1) + "%;" +
          "top:" + y.toFixed(1) + "%;" +
          "--dx:" + dx.toFixed(0) + "px;" +
          "--dy:" + dy.toFixed(0) + "px;" +
          "--dur:" + dur.toFixed(1) + "s;" +
          "--delay:" + delay.toFixed(1) + "s;" +
          "--max-op:" + maxOp.toFixed(2) +
        '"></span>';
    }
    box.innerHTML = html;
  }

  /* ===================== 4. НАВИГАЦИЯ + ПЛАВНЫЙ СКРОЛЛ ===================== */
  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  // Любая внутренняя ссылка-якорь #id — скроллим в .snap контейнере
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const id = link.getAttribute("href").slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      closeMobileMenu();
      scrollToId(id);
    });
  });

  /* ===================== 5. АКТИВНАЯ СЕКЦИЯ ===================== */
  function setActive(id) {
    document.querySelectorAll(".nav-link, .dot, .mobile-link").forEach(function (el) {
      const match = el.getAttribute("data-section") === id ||
                    el.getAttribute("href") === "#" + id;
      el.classList.toggle("is-active", match);
    });
  }

  // rootMargin сжимает область наблюдения до горизонтальной линии по центру экрана:
  // секция считается активной, когда пересекает центр. Работает даже если секция
  // выше экрана (длинный текст истории и т.п.).
  const activeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { root: snap, rootMargin: "-50% 0px -50% 0px", threshold: 0 });
  sections.forEach(function (s) { activeObserver.observe(s); });

  /* ===================== 6. REVEAL (появление) ===================== */
  if (!reduceMotion) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { root: snap, threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ===================== 7. СЧЁТЧИКИ ===================== */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const prefix = el.getAttribute("data-prefix") || "";
    // data-plain — без разделителя тысяч (например, для года)
    const plain = el.hasAttribute("data-plain");
    const fmt = function (v) { return plain ? String(v) : v.toLocaleString("ru-RU"); };
    if (reduceMotion) {
      el.textContent = prefix + fmt(target) + suffix;
      el.dataset.done = "1";
      return;
    }
    const duration = 1600;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      // плавное замедление к концу
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = prefix + fmt(value) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.dataset.done = "1";
    }
    requestAnimationFrame(tick);
  }

  const counters = document.querySelectorAll(".stat__num");
  if (counters.length) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { root: snap, threshold: 0.4 });
    counters.forEach(function (c) { counterObserver.observe(c); });
  }

  /* ===================== 8. БУРГЕР-МЕНЮ ===================== */
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const overlay = document.getElementById("mobileOverlay");

  function openMobileMenu() {
    mobileMenu.classList.add("is-open");
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add("is-open"); });
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    mobileMenu.setAttribute("aria-hidden", "false");
  }
  function closeMobileMenu() {
    if (!mobileMenu.classList.contains("is-open")) return;
    mobileMenu.classList.remove("is-open");
    overlay.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    setTimeout(function () { overlay.hidden = true; }, 400);
  }
  if (burger) {
    burger.addEventListener("click", function () {
      mobileMenu.classList.contains("is-open") ? closeMobileMenu() : openMobileMenu();
    });
    overlay.addEventListener("click", closeMobileMenu);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMobileMenu();
    });
  }

  /* ===================== 9. ШАПКА ПРИ ПРОКРУТКЕ ===================== */
  const header = document.getElementById("header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", snap.scrollTop > 40);
  }
  snap.addEventListener("scroll", onScroll, { passive: true });

  /* ===================== ЯЗЫК: КНОПКИ ===================== */
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
      closeMobileMenu();
    });
  });

  /* ===================== ИНИЦИАЛИЗАЦИЯ ===================== */
  document.getElementById("year").textContent = new Date().getFullYear();
  buildDust();
  buildGlints();
  applyLanguage(getCurrentLang());
  onScroll();
  setActive("intro");
})();
