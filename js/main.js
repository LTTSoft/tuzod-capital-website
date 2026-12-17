/* =========================================================
   TUZOD CAPITAL — Site logic
   Handles: i18n rendering, navigation, language switching,
   scroll reveal, contact form, and a rule-based chatbot.
   ========================================================= */
(function () {
  "use strict";

  var LANGS = window.TUZOD_LANGS || [];
  var DICT = window.TUZOD_I18N || {};
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "tuzod_lang";

  /* ---------- language persistence ---------- */
  function getStoredLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(code) {
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* ignore */ }
  }
  function detectLang() {
    var stored = getStoredLang();
    if (stored && DICT[stored]) return stored;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (DICT[nav]) return nav;
    return DEFAULT_LANG;
  }

  var currentLang = detectLang();

  /* ---------- resolver ---------- */
  function t(path) {
    var parts = path.split(".");
    var node = DICT[currentLang];
    for (var i = 0; i < parts.length; i++) {
      if (node == null) break;
      node = node[parts[i]];
    }
    if (node == null) {
      node = DICT[DEFAULT_LANG];
      for (var j = 0; j < parts.length; j++) {
        if (node == null) break;
        node = node[parts[j]];
      }
    }
    return node == null ? path : node;
  }

  function getData(path) {
    var parts = path.split(".");
    var node = DICT[currentLang];
    for (var i = 0; i < parts.length; i++) {
      if (node == null) break;
      node = node[parts[i]];
    }
    if (node == null) {
      node = DICT[DEFAULT_LANG];
      for (var j = 0; j < parts.length; j++) {
        if (node == null) break;
        node = node[parts[j]];
      }
    }
    return node;
  }

  function esc(str) {
    var div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  /* ---------- apply static [data-i18n] ---------- */
  function applyStaticI18n(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });
    scope.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n-placeholder"));
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });
    document.documentElement.setAttribute("lang", currentLang);
    var titleKey = document.body.getAttribute("data-title-i18n");
    if (titleKey) {
      document.title = t(titleKey) + " — " + t("brand.name") + " " + t("brand.suffix");
    }
  }

  /* ---------- header / nav ---------- */
  function updateActiveNav() {
    var page = document.body.getAttribute("data-page");
    document.querySelectorAll(".nav-primary a[data-page], .mobile-nav a[data-page]").forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("data-page") === page);
    });
  }

  function buildLangMenus() {
    var menu = document.getElementById("langMenu");
    var mobileMenu = document.getElementById("mobileNavLangs");
    var label = document.getElementById("langCurrentLabel");
    if (label) label.textContent = currentLang.toUpperCase();

    if (menu) {
      menu.innerHTML = "";
      LANGS.forEach(function (l) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = l.native;
        btn.setAttribute("data-lang", l.code);
        if (l.code === currentLang) btn.classList.add("is-active");
        btn.addEventListener("click", function () { setLang(l.code); });
        menu.appendChild(btn);
      });
    }
    if (mobileMenu) {
      mobileMenu.innerHTML = "";
      LANGS.forEach(function (l) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = l.code.toUpperCase();
        btn.setAttribute("data-lang", l.code);
        if (l.code === currentLang) btn.classList.add("is-active");
        btn.addEventListener("click", function () { setLang(l.code); });
        mobileMenu.appendChild(btn);
      });
    }
  }

  function setLang(code) {
    if (!DICT[code]) return;
    currentLang = code;
    storeLang(code);
    renderAll();
    var langSwitch = document.getElementById("langSwitch");
    if (langSwitch) langSwitch.classList.remove("is-open");
    var mobileNav = document.getElementById("mobileNav");
    if (mobileNav) mobileNav.classList.remove("is-open");
  }

  /* ---------- scroll effects ---------- */
  function initScrollEffects() {
    var header = document.getElementById("siteHeader");
    function onScroll() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initReveal() {
    // No-op: content is visible by default (see .reveal in css). A scroll-
    // triggered fade-in was tried here and dropped — adding a "hide" class
    // after first paint animates FROM visible TO hidden for anything the
    // observer hasn't reached yet (e.g. content rendered dynamically below
    // the fold), which can strand it invisible. Simpler and more robust to
    // just always show content immediately.
  }

  /* ---------- mobile nav + lang dropdown toggles ---------- */
  function initToggles() {
    var navToggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", function () {
        mobileNav.classList.toggle("is-open");
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { mobileNav.classList.remove("is-open"); });
      });
    }
    var langSwitch = document.getElementById("langSwitch");
    var langBtn = document.getElementById("langSwitchBtn");
    if (langSwitch && langBtn) {
      langBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        langSwitch.classList.toggle("is-open");
      });
      document.addEventListener("click", function (e) {
        if (!langSwitch.contains(e.target)) langSwitch.classList.remove("is-open");
      });
    }
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var exploreList = document.getElementById("footerExploreLinks");
    if (exploreList) {
      var items = [
        { href: "about.html", label: t("nav.about") },
        { href: "model.html", label: t("nav.model") },
        { href: "structure.html", label: t("nav.structure") },
        { href: "contact.html", label: t("nav.contact") }
      ];
      exploreList.innerHTML = items.map(function (i) {
        return '<li><a href="' + i.href + '">' + esc(i.label) + "</a></li>";
      }).join("");
    }
    var legalList = document.getElementById("footerLegalLinks");
    if (legalList) {
      legalList.innerHTML =
        '<li><a href="privacy-policy.html">' + esc(privacyLabel()) + "</a></li>" +
        '<li><a href="terms-of-use.html">' + esc(termsLabel()) + "</a></li>";
    }
    var year = document.getElementById("footerYear");
    if (year) year.textContent = new Date().getFullYear();
    var copyright = document.getElementById("footerCopyright");
    if (copyright) copyright.textContent = t("footer.copyright");
    var disclaimer = document.getElementById("footerDisclaimer");
    if (disclaimer) disclaimer.textContent = t("footer.disclaimer");
    var band = document.getElementById("disclosureBand");
    if (band) band.textContent = t("footer.disclaimer");
  }
  function privacyLabel() {
    var map = { en:"Privacy Policy", vi:"Chính sách Quyền riêng tư", zh:"隐私政策", it:"Informativa sulla privacy", ko:"개인정보 처리방침", ja:"プライバシーポリシー", fr:"Politique de confidentialité", de:"Datenschutzerklärung", es:"Política de Privacidad" };
    return map[currentLang] || map.en;
  }
  function termsLabel() {
    var map = { en:"Terms of Use", vi:"Điều khoản Sử dụng", zh:"使用条款", it:"Termini di utilizzo", ko:"이용약관", ja:"利用規約", fr:"Conditions d'utilisation", de:"Nutzungsbedingungen", es:"Términos de Uso" };
    return map[currentLang] || map.en;
  }

  /* ---------- page renderers ---------- */
  function renderHome() {
    var statsGrid = document.getElementById("statsGrid");
    if (statsGrid) {
      var stats = getData("home.stats.items") || [];
      statsGrid.innerHTML = stats.map(function (s) {
        return '<div class="stat-item reveal is-visible"><div class="stat-num">' + esc(s.num) +
          '</div><div class="stat-label">' + esc(s.label) + "</div></div>";
      }).join("");
    }

    var modelGrid = document.getElementById("modelPreviewGrid");
    if (modelGrid) {
      var cards = getData("home.modelPreview.cards") || [];
      modelGrid.innerHTML = cards.map(function (c) {
        return '<a class="strategy-card reveal" href="model.html">' +
          '<div><span class="strategy-num">' + esc(c.num) + "</span>" +
          '<h3 class="strategy-title">' + esc(c.title) + "</h3>" +
          '<p class="strategy-desc">' + esc(c.desc) + "</p></div>" +
          '<span class="strategy-link">' + esc(learnMoreLabel()) +
          '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          "</a>";
      }).join("");
    }

    var valuesGrid = document.getElementById("valuesPreviewGrid");
    if (valuesGrid) {
      var vItems = getData("home.valuesPreview.items") || [];
      valuesGrid.style.gridTemplateColumns = "repeat(" + vItems.length + ", 1fr)";
      valuesGrid.innerHTML = vItems.map(function (v, idx) {
        return '<div class="pillar-card reveal"><div class="pillar-index">0' + (idx + 1) + "</div>" +
          '<div class="pillar-title">' + esc(v.title) + "</div>" +
          '<div class="pillar-desc">' + esc(v.desc) + "</div></div>";
      }).join("");
    }

    var qlGrid = document.getElementById("quickLinksGrid");
    if (qlGrid) {
      var qlItems = getData("home.quickLinks.items") || [];
      var qlLinks = [
        { href: "about.html", label: t("nav.about") },
        { href: "model.html", label: t("nav.model") },
        { href: "structure.html", label: t("nav.structure") },
        { href: "contact.html", label: t("nav.contact") }
      ];
      qlGrid.innerHTML = qlItems.map(function (desc, idx) {
        var link = qlLinks[idx] || qlLinks[0];
        return '<a class="quicklink-card reveal" href="' + link.href + '">' +
          '<div class="quicklink-index">0' + (idx + 1) + "</div>" +
          '<div class="quicklink-title">' + esc(link.label) + "</div>" +
          '<div class="quicklink-desc">' + esc(desc) + "</div>" +
          '<span class="quicklink-arrow"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          "</a>";
      }).join("");
    }

    renderHomeFaq();
  }

  function renderHomeFaq() {
    var list = document.getElementById("faqList");
    if (!list) return;
    var topics = getData("chatbot.topics") || [];
    var wasOpen = {};
    list.querySelectorAll(".faq-item.is-open").forEach(function (el) { wasOpen[el.getAttribute("data-key")] = true; });
    list.innerHTML = topics.map(function (topic, idx) {
      var answer = t("chatbot.answers." + topic.key);
      var openClass = wasOpen[topic.key] ? " is-open" : (idx === 0 ? " is-open" : "");
      return '<div class="faq-item' + openClass + '" data-key="' + esc(topic.key) + '">' +
        '<button type="button" class="faq-q"><span>' + esc(topic.label) + '</span><span class="faq-q-icon"></span></button>' +
        '<div class="faq-a"><div class="faq-a-inner">' + esc(answer) + "</div></div>" +
        "</div>";
    }).join("");
    list.querySelectorAll(".faq-q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.parentElement;
        item.classList.toggle("is-open");
      });
    });
  }
  function learnMoreLabel() {
    var map = { en:"Learn more", vi:"Tìm hiểu thêm", zh:"了解更多", it:"Scopri di più", ko:"더 알아보기", ja:"詳しく見る", fr:"En savoir plus", de:"Mehr erfahren", es:"Saber más" };
    return map[currentLang] || map.en;
  }

  function renderAbout() {
    var pillars = document.getElementById("namePillarsGrid");
    if (pillars) {
      var items = getData("aboutPage.name.pillars") || [];
      pillars.style.gridTemplateColumns = "repeat(" + items.length + ", 1fr)";
      pillars.innerHTML = items.map(function (p, idx) {
        return '<div class="pillar-card reveal"><div class="pillar-index">0' + (idx + 1) + "</div>" +
          '<div class="name-letter">' + esc(p.word.split(" ")[0]) + "</div>" +
          '<div class="pillar-title">' + esc(p.word) + "</div>" +
          '<div class="pillar-desc">' + esc(p.text) + "</div></div>";
      }).join("");
    }

    var values = document.getElementById("valuesGrid");
    if (values) {
      var vItems = getData("aboutPage.values.items") || [];
      values.style.gridTemplateColumns = "repeat(" + vItems.length + ", 1fr)";
      values.innerHTML = vItems.map(function (v, idx) {
        return '<div class="pillar-card reveal"><div class="pillar-index">0' + (idx + 1) + "</div>" +
          '<div class="pillar-title">' + esc(v.title) + "</div>" +
          '<div class="pillar-desc">' + esc(v.desc) + "</div></div>";
      }).join("");
    }

    var culture = document.getElementById("cultureList");
    if (culture) {
      var points = getData("aboutPage.culture.points") || [];
      culture.innerHTML = points.map(function (p) {
        return '<li class="strategy-points reveal" style="padding-left:18px;position:relative;margin-bottom:10px;color:var(--gray-600);font-size:.98rem;">' +
          '<span style="position:absolute;left:0;top:10px;width:8px;height:1px;background:var(--aqua);"></span>' + esc(p) + "</li>";
      }).join("");
    }
  }

  function renderModel() {
    var list = document.getElementById("linesList");
    if (list) {
      var cards = getData("modelPage.lines") || [];
      list.innerHTML = cards.map(function (c) {
        var points = (c.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
        return '<div class="strategy-detail-card reveal">' +
          '<div class="strategy-detail-head"><span class="strategy-num">' + esc(c.num) + "</span>" +
          '<h3 class="strategy-title">' + esc(c.title) + "</h3></div>" +
          '<div><p class="strategy-desc">' + esc(c.desc) + "</p>" +
          '<ul class="strategy-points">' + points + "</ul></div>" +
          "</div>";
      }).join("");
    }
    var riskGrid = document.getElementById("riskGrid");
    if (riskGrid) {
      var cats = getData("modelPage.riskCategories") || [];
      var levelLabel = { critical: riskLevelLabel("critical"), high: riskLevelLabel("high"), medium: riskLevelLabel("medium") };
      riskGrid.innerHTML = cats.map(function (c) {
        return '<div class="risk-chip reveal"><div class="risk-chip-head">' +
          '<span class="risk-chip-title">' + esc(c.title) + "</span>" +
          '<span class="risk-level risk-level--' + esc(c.level) + '">' + esc(levelLabel[c.level] || c.level) + "</span></div>" +
          '<p class="risk-chip-desc">' + esc(c.desc) + "</p></div>";
      }).join("");
    }
  }
  function riskLevelLabel(level) {
    var map = {
      en:{critical:"Critical",high:"High",medium:"Medium"},
      vi:{critical:"Nghiêm trọng",high:"Cao",medium:"Trung bình"},
      zh:{critical:"严重",high:"高",medium:"中"},
      it:{critical:"Critico",high:"Alto",medium:"Medio"},
      ko:{critical:"심각",high:"높음",medium:"보통"},
      ja:{critical:"重大",high:"高",medium:"中"},
      fr:{critical:"Critique",high:"Élevé",medium:"Moyen"},
      de:{critical:"Kritisch",high:"Hoch",medium:"Mittel"},
      es:{critical:"Crítico",high:"Alto",medium:"Medio"}
    };
    return (map[currentLang] || map.en)[level];
  }

  function renderStructure() {
    var grid = document.getElementById("structureGrid");
    if (!grid) return;
    var blocks = getData("structurePage.blocks") || [];
    grid.innerHTML = blocks.map(function (b, idx) {
      var variant = (idx % 6) + 1;
      var points = (b.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
      return '<div class="team-card reveal">' +
        '<div class="team-photo team-photo--v' + variant + '"><span>' + esc(b.role) + "</span></div>" +
        '<div class="team-info"><div class="team-name">' + esc(b.role) + "</div>" +
        (b.head && b.head !== "—" ? '<div class="team-role">' + esc(b.head) + "</div>" : "") +
        '<ul class="strategy-points" style="margin-top:12px;">' + points + "</ul></div></div>";
    }).join("");
  }

  function encodeFormData(form) {
    var data = new FormData(form);
    var params = new URLSearchParams();
    data.forEach(function (value, key) { params.append(key, value); });
    return params.toString();
  }

  function renderContact() {
    var form = document.getElementById("contactForm");
    if (form && !form.dataset.bound) {
      form.dataset.bound = "true";
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var success = document.getElementById("formSuccess");
        var error = document.getElementById("formError");
        if (error) { error.style.display = "none"; }
        var submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodeFormData(form)
        }).then(function (res) {
          if (!res.ok) throw new Error("Form submission failed: " + res.status);
          if (success) {
            success.textContent = t("contactPage.form.success");
            success.classList.add("is-visible");
          }
          form.reset();
        }).catch(function () {
          // Expected when previewed outside Netlify (e.g. opened as a local
          // file, or hosted elsewhere) — Netlify Forms only works once the
          // site is actually deployed on Netlify.
          if (error) {
            error.textContent = t("contactPage.form.error");
            error.style.display = "block";
          }
        }).finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
      });
    }
  }

  function renderLegalPage() {
    var page = document.body.dataset.page;
    var dataKey = page === "privacy" ? "privacyPage" : page === "terms" ? "termsPage" : null;
    var container = document.getElementById("legalSections");
    if (!dataKey || !container) return;
    var sections = getData(dataKey + ".sections") || [];
    container.innerHTML = sections.map(function (s) {
      return '<div class="legal-section reveal">' +
        "<h2>" + esc(s.heading) + "</h2>" +
        "<p>" + esc(s.body) + "</p></div>";
    }).join("");
    var intro = document.getElementById("legalIntro");
    if (intro) intro.textContent = t(dataKey + ".intro");
    var meta = document.getElementById("legalMeta");
    if (meta) meta.textContent = t(dataKey + ".meta.updated");
  }

  /* ---------- chatbot (free, client-side, keyword-matched FAQ) ---------- */
  var chatState = { open: false, messages: [{ role: "bot", kind: "greeting" }] };

  function chatComposeAnswer(key) {
    var linkMap = { about: "about.html", model: "model.html", structure: "structure.html", values: "about.html", contact: "contact.html", privacy: "privacy-policy.html" };
    var href = linkMap[key] || "index.html";
    var answer = t("chatbot.answers." + key);
    return esc(answer) + '<br><a href="' + href + '">' + esc(learnMoreLabel()) + " &rarr;</a>";
  }

  function chatRenderMessages() {
    var box = document.getElementById("chatMessages");
    if (!box) return;
    box.innerHTML = chatState.messages.map(function (m) {
      if (m.role === "user") {
        return '<div class="chat-bubble chat-bubble--user">' + esc(m.text) + "</div>";
      }
      var html;
      if (m.kind === "greeting") html = esc(t("chatbot.greeting"));
      else if (m.kind === "fallback") html = esc(t("chatbot.fallback"));
      else html = chatComposeAnswer(m.key);
      return '<div class="chat-bubble chat-bubble--bot">' + html + "</div>";
    }).join("");
    box.scrollTop = box.scrollHeight;
  }

  function chatRenderTopics() {
    var row = document.getElementById("chatTopics");
    if (!row) return;
    var items = getData("chatbot.topics") || [];
    row.innerHTML = items.map(function (it) {
      return '<button type="button" class="chat-topic-chip" data-key="' + esc(it.key) + '">' + esc(it.label) + "</button>";
    }).join("");
    row.querySelectorAll(".chat-topic-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var key = chip.getAttribute("data-key");
        var items2 = getData("chatbot.topics") || [];
        var item = items2.filter(function (i) { return i.key === key; })[0];
        chatState.messages.push({ role: "user", text: item ? item.label : key });
        chatState.messages.push({ role: "bot", kind: "answer", key: key });
        chatRenderMessages();
      });
    });
  }

  function chatMatchIntent(text) {
    var lower = text.toLowerCase();
    var items = getData("chatbot.topics") || [];
    for (var i = 0; i < items.length; i++) {
      var kws = items[i].keywords || [];
      for (var j = 0; j < kws.length; j++) {
        if (lower.indexOf(String(kws[j]).toLowerCase()) !== -1) return items[i].key;
      }
    }
    return null;
  }

  function chatRenderChrome() {
    var title = document.getElementById("chatTitle");
    var input = document.getElementById("chatInput");
    if (title) title.textContent = t("chatbot.title");
    if (input) input.setAttribute("placeholder", t("chatbot.placeholder"));
    chatRenderTopics();
    chatRenderMessages();
  }

  function buildChatWidget() {
    if (document.getElementById("chatLauncher")) return;

    var launcher = document.createElement("button");
    launcher.type = "button";
    launcher.id = "chatLauncher";
    launcher.className = "chat-launcher";
    launcher.setAttribute("aria-label", "Chat");
    launcher.innerHTML =
      '<svg class="chat-launcher-chat" viewBox="0 0 24 24" fill="none"><path d="M4 5h16v11H8l-4 4V5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '<svg class="chat-launcher-close" viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

    var panel = document.createElement("div");
    panel.id = "chatPanel";
    panel.className = "chat-panel";
    panel.innerHTML =
      '<div class="chat-header">' +
        '<div><div class="chat-header-title" id="chatTitle">TUZOD Assistant</div></div>' +
        '<button type="button" class="chat-close-btn" id="chatCloseBtn" aria-label="Close">' +
        '<svg viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      "</div>" +
      '<div class="chat-messages" id="chatMessages"></div>' +
      '<div class="chat-topics" id="chatTopics"></div>' +
      '<form class="chat-input-row" id="chatForm">' +
        '<input type="text" id="chatInput" autocomplete="off">' +
        '<button type="submit" class="chat-send-btn" aria-label="Send">' +
        '<svg viewBox="0 0 24 24" fill="none"><path d="M3 11l18-7-7 18-3-8-8-3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg></button>' +
      "</form>";

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    function setOpen(open) {
      chatState.open = open;
      launcher.classList.toggle("is-open", open);
      panel.classList.toggle("is-open", open);
      if (open) {
        var input = document.getElementById("chatInput");
        if (input) setTimeout(function () { input.focus(); }, 150);
      }
    }

    launcher.addEventListener("click", function () { setOpen(!chatState.open); });
    document.getElementById("chatCloseBtn").addEventListener("click", function () { setOpen(false); });

    document.getElementById("chatForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("chatInput");
      var text = (input.value || "").trim();
      if (!text) return;
      chatState.messages.push({ role: "user", text: text });
      input.value = "";
      var key = chatMatchIntent(text);
      chatState.messages.push(key ? { role: "bot", kind: "answer", key: key } : { role: "bot", kind: "fallback" });
      chatRenderMessages();
    });

    chatRenderChrome();
  }

  /* ---------- master render ---------- */
  function renderAll() {
    applyStaticI18n(document);
    buildLangMenus();
    updateActiveNav();
    renderFooter();
    renderHome();
    renderAbout();
    renderModel();
    renderStructure();
    renderContact();
    renderLegalPage();
    chatRenderChrome();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initToggles();
    initScrollEffects();
    buildChatWidget();
    renderAll();
    initReveal();
  });
})();
