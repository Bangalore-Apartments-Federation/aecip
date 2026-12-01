/* Shared components for AeCIP pages: video player, updates list, lightbox.
   Content lives in media.js — you shouldn't need to edit this file. */
(function () {
  var DATA = window.AECIP || { videos: [], updates: [] };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var fmtDate = function (iso) { var p = iso.split("-"); return (p[2] ? +p[2] + " " : "") + MONTHS[+p[1] - 1] + " " + p[0]; };

  /* ---------------- video player ---------------- */
  function wantHD() {
    var saved = store.get("aecip-q");
    if (saved) return saved === "hd";
    var c = navigator.connection || {};
    if (c.saveData) return false;
    return Math.min(screen.width, innerWidth) >= 900;
  }
  function startLang(v) {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && v.sources[q]) return q;
    var s = store.get("aecip-lang");
    return s && v.sources[s] ? s : "en";
  }

  function mountPlayer(el) {
    var v = DATA.videos.filter(function (x) { return x.id === el.dataset.player; })[0] || DATA.videos[0];
    if (!v) return;
    var lang = startLang(v), hd = wantHD();
    var langs = Object.keys(v.sources);
    el.classList.add("player");
    el.innerHTML =
      '<div class="pl-frame"><video controls playsinline preload="none" poster="' + esc(v.poster) + '"></video></div>' +
      '<div class="pl-bar">' +
        '<div class="pl-langs" role="group" aria-label="Language">' +
          langs.map(function (k) { return '<button type="button" data-lang="' + k + '">' + esc(v.sources[k].label) + "</button>"; }).join("") +
        "</div>" +
        '<button type="button" class="pl-q" title="Video quality"></button>' +
      "</div>";
    var video = el.querySelector("video");
    var qBtn = el.querySelector(".pl-q");

    function apply(keepTime) {
      var t = video.currentTime, wasPlaying = !video.paused && !video.ended;
      video.src = v.sources[lang][hd ? "hd" : "sd"];
      el.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
      qBtn.textContent = hd ? "HD 1080p" : "SD 720p";
      qBtn.classList.toggle("on", hd);
      if (keepTime && t > 0) {
        video.addEventListener("loadedmetadata", function f() { video.removeEventListener("loadedmetadata", f); video.currentTime = t; if (wasPlaying) video.play().catch(function () {}); });
        video.load();
      }
      el.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
    }
    el.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { if (lang === b.dataset.lang) return; lang = b.dataset.lang; store.set("aecip-lang", lang); apply(true); });
    });
    qBtn.addEventListener("click", function () { hd = !hd; store.set("aecip-q", hd ? "hd" : "sd"); apply(true); });
    el.getLang = function () { return lang; };
    apply(false);
  }

  /* ---------------- updates ---------------- */
  function card(u) {
    var photos = (u.photos || []);
    var media;
    if (photos.length) {
      media = '<div class="up-photos n' + Math.min(photos.length, 3) + '">' +
        photos.slice(0, 3).map(function (p, i) {
          var more = (i === 2 && photos.length > 3) ? '<span class="more">+' + (photos.length - 3) + "</span>" : "";
          return '<button type="button" class="ph" data-gallery=\'' + esc(JSON.stringify(photos)) + '\' data-i="' + i + '"><img src="' + esc(p) + '" alt="' + esc(u.title) + '" loading="lazy">' + more + "</button>";
        }).join("") + "</div>";
    } else {
      media = '<div class="up-soon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg><span>' + esc(u.soon || "Photos coming soon") + "</span></div>";
    }
    return '<article class="up' + (u.upcoming ? " upcoming" : "") + '" data-type="' + esc(u.type) + '">' + media +
      '<div class="up-body"><p class="up-meta"><span class="chip">' + esc(u.type) + "</span>" +
      '<span class="mono">' + (u.upcoming ? "Coming · " : "") + esc(fmtDate(u.date)) + "</span></p>" +
      "<h3>" + esc(u.title) + "</h3><p>" + esc(u.text) + "</p>" +
      (u.link ? '<a class="up-link" href="' + esc(u.link.href) + '">' + esc(u.link.label) + ' <span aria-hidden="true">→</span></a>' : "") +
      "</div></article>";
  }
  function sorted() {
    return DATA.updates.slice().sort(function (a, b) {
      if (!!a.upcoming !== !!b.upcoming) return a.upcoming ? 1 : -1;   // past/now first, upcoming after
      return a.upcoming ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });
  }
  function mountUpdates(el) {
    var limit = +el.dataset.limit || 0;
    var list = sorted();
    if (limit) list = list.slice(0, limit);
    el.innerHTML = list.map(card).join("");
    var filters = document.querySelector("[data-filters]");
    if (filters && !limit) {
      var types = ["All"].concat(list.map(function (u) { return u.type; }).filter(function (t, i, a) { return a.indexOf(t) === i; }));
      filters.innerHTML = types.map(function (t, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-f="' + esc(t) + '">' + esc(t) + "</button>"; }).join("");
      filters.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        filters.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
        el.querySelectorAll(".up").forEach(function (c) { c.hidden = !(b.dataset.f === "All" || c.dataset.type === b.dataset.f); });
      });
    }
  }

  /* ---------------- lightbox ---------------- */
  var lb, lbImg, gal = [], gi = 0;
  function show() { lbImg.src = gal[gi]; lb.querySelector(".lb-n").textContent = gal.length > 1 ? (gi + 1) + " / " + gal.length : ""; }
  function openLB(list, i) {
    if (!lb) {
      lb = document.createElement("div"); lb.className = "lb";
      lb.innerHTML = '<button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><img alt=""><button class="lb-nx" aria-label="Next">›</button><span class="lb-n mono"></span>';
      document.body.appendChild(lb); lbImg = lb.querySelector("img");
      lb.addEventListener("click", function (e) {
        if (e.target.closest(".lb-p")) { gi = (gi - 1 + gal.length) % gal.length; show(); }
        else if (e.target.closest(".lb-nx")) { gi = (gi + 1) % gal.length; show(); }
        else if (e.target !== lbImg) lb.classList.remove("open");
      });
      addEventListener("keydown", function (e) {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") lb.classList.remove("open");
        if (e.key === "ArrowLeft") { gi = (gi - 1 + gal.length) % gal.length; show(); }
        if (e.key === "ArrowRight") { gi = (gi + 1) % gal.length; show(); }
      });
    }
    gal = list; gi = i; lb.classList.toggle("single", list.length < 2); show(); lb.classList.add("open");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-gallery]"); if (!b) return;
    openLB(JSON.parse(b.dataset.gallery), +b.dataset.i);
  });

  /* ---------------- videos page extras ---------------- */
  function mountVideoInfo() {
    var host = document.querySelector("[data-video-info]");
    var pl = document.querySelector("[data-player]");
    if (!host || !pl) return;
    var v = DATA.videos.filter(function (x) { return x.id === pl.dataset.player; })[0] || DATA.videos[0];
    host.innerHTML = '<p class="mono vi-meta">' + esc(v.duration) + " · " + Object.keys(v.sources).map(function (k) { return esc(v.sources[k].label); }).join(" / ") + "</p>" +
      "<h2>" + esc(v.title) + "</h2><p>" + esc(v.text) + "</p>" +
      '<a class="btn wa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>Share on WhatsApp</a>';
    var wa = host.querySelector(".wa");
    function setWA() {
      var lang = pl.getLang ? pl.getLang() : "en";
      var url = location.origin + location.pathname + "?lang=" + lang;
      wa.href = "https://wa.me/?text=" + encodeURIComponent(v.title + " — watch BAF's e-waste film (" + v.sources[lang].label + "): " + url);
    }
    pl.addEventListener("langchange", setWA); setWA();
    var more = document.querySelector("[data-video-more]");
    if (more) {
      more.innerHTML = DATA.videos.filter(function (x) { return x.id !== v.id; }).map(function (x) {
        return '<a class="vcard" href="?v=' + esc(x.id) + '"><img src="' + esc(x.poster) + '" alt="" loading="lazy"><span class="mono">' + esc(x.duration) + "</span><h4>" + esc(x.title) + "</h4></a>";
      }).join("") + '<div class="vcard soon"><span class="mono">Coming soon</span><h4>More films for apartment communities</h4></div>';
    }
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    var vq = new URLSearchParams(location.search).get("v");
    document.querySelectorAll("[data-player]").forEach(function (el) { if (vq && el.hasAttribute("data-player-switchable")) el.dataset.player = vq; mountPlayer(el); });
    document.querySelectorAll("[data-updates]").forEach(mountUpdates);
    mountVideoInfo();
    document.dispatchEvent(new Event("aecip:ready"));
  });
})();
