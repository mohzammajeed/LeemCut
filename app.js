(function () {
  var c = window.LC || {};
  var d = document;
  var $ = function (id) { return d.getElementById(id); };

  function el(tag, text, parent, cls) {
    var node = d.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    if (parent) parent.appendChild(node);
    return node;
  }

  function save(v) {
    try { localStorage.setItem("lang", v); } catch (e) {}
  }

  var lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}

  function t(en, ur) {
    return lang === "ur" ? ur : en;
  }

  function renderPreviews(id, list) {
    var box = $(id);
    if (!box) return;
    box.textContent = "";
    if (Array.isArray(list) && list.length) {
      list.forEach(function (item) {
        var fig = el("figure", "", box, "preview-card");
        var img = el("img", "", fig);
        var src = typeof item === "string" ? item : item.src;
        var alt = typeof item === "string" ? "LeemCut video editor preview" : (item.alt || "LeemCut preview");
        img.src = src;
        img.alt = alt;
        img.loading = "lazy";
        img.width = 480;
        img.height = 853;
        if (typeof item === "object" && (item.labelEn || item.labelUr)) {
          el("figcaption", t(item.labelEn || item.labelUr, item.labelUr || item.labelEn), fig);
        }
      });
    } else {
      for (var k = 0; k < 4; k++) {
        el("div", t("Preview coming soon", "تصویر جلد آ رہی ہے"), box, "preview-placeholder");
      }
    }
  }

  function render() {
    d.documentElement.lang = lang;
    d.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

    d.querySelectorAll("[data-ur]").forEach(function (node) {
      if (node.dataset.en == null) node.dataset.en = node.textContent;
      node.textContent = t(node.dataset.en, node.dataset.ur);
    });

    var langBtn = $("lang");
    if (langBtn) langBtn.textContent = t("اردو", "English");

    d.querySelectorAll(".apk").forEach(function (a) {
      a.href = c.apkUrl || "LeemCut.apk";
      if (!c.apkAvailable) {
        a.setAttribute("aria-disabled", "true");
        a.textContent = t("APK Coming Soon", "APK جلد آ رہی ہے");
        a.removeAttribute("download");
        a.onclick = function (ev) {
          ev.preventDefault();
          var notice = $("apk-notice");
          if (notice) {
            notice.hidden = false;
            notice.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        };
      } else {
        a.removeAttribute("aria-disabled");
        a.setAttribute("download", "");
        a.onclick = null;
      }
    });

    var apkNotice = $("apk-notice");
    if (apkNotice) apkNotice.hidden = Boolean(c.apkAvailable);

    var version = c.version || "1.0.0";
    var size = c.size || "24 MB";
    d.querySelectorAll(".meta").forEach(function (e) {
      e.textContent = t("Version ", "ورژن ") + version + " | " + size + " | Android";
    });

    var phones = $("phones");
    if (phones) {
      phones.textContent = c.minAndroid
        ? t("Android " + c.minAndroid + " and newer.", "اینڈرائیڈ " + c.minAndroid + " اور اس سے نئے فون۔")
        : t("Android phones. The minimum version will be listed here.", "اینڈرائیڈ فون۔ کم از کم ورژن یہاں لکھا جائے گا۔");
    }

    var offline = $("offline");
    if (offline) {
      var off = c.offline || {};
      offline.textContent = t(off.en || "Details coming soon.", off.ur || "تفصیل جلد آ رہی ہے۔");
    }

    renderPreviews("shots", c.screenshots);

    var social = $("social");
    if (social) {
      social.textContent = "";
      var socials = c.socials || {};
      Object.keys(socials).forEach(function (name) {
        if (!socials[name]) return;
        var a = el("a", name, social);
        a.href = socials[name];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      });
    }

    var methods = $("methods");
    if (methods) {
      methods.textContent = "";
      (c.donate || []).forEach(function (x) {
        if (!x.number) return;
        var card = el("div", "", methods, "method-card");
        el("h3", x.name, card);
        if (x.title) el("p", x.title, card);
        var num = el("p", x.number, card, "method-number");
        num.dir = "ltr";
        var copyBtn = el("button", t("Copy number", "نمبر کاپی کریں"), card, "btn btn-sm");
        copyBtn.type = "button";
        copyBtn.onclick = function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(x.number).then(function () {
              copyBtn.textContent = t("Copied", "کاپی ہو گیا");
            });
          }
        };
      });
      if (!methods.children.length) {
        el("p", t("Payment details will be added soon.", "ادائیگی کی تفصیل جلد شامل ہوگی۔"), methods);
      }
    }
  }

  var toggle = $("lang");
  if (toggle) {
    toggle.onclick = function () {
      lang = lang === "en" ? "ur" : "en";
      save(lang);
      render();
    };
  }

  render();
})();
