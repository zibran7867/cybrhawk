/* =====================================================================
   CybrHawk — HawkStrike: the product walkthrough hero (one section)
   ---------------------------------------------------------------------
   Builds the walkthrough player into an empty Elementor container with
   the CSS class `hs-hero`, sitting immediately after the theme's
   breadcrumb band and before the page's existing vl-about intro. Pairs
   with HawkStrike.css. Nothing else on the page is touched.

   The recording is the hero, and it is a capture of a LIGHT-themed
   console, so the band around it is light too: the frame then reads as
   a device sitting on the page rather than a hole punched in a dark
   strip. The one idea it carries: the scrub bar IS the chapter map — eleven
   segments sized by chapter length, filling blue as they play, with the
   same eleven repeated below the frame as a seek rail.

   Progressive enhancement: the <video> is written with the native
   `controls` attribute and that attribute is removed only once the
   custom bar is built, so JS off, or a builder that throws, still
   leaves a usable player.

   Duration: the published WebM carries no Duration element, so browsers
   report video.duration as Infinity. CONTENT.duration is authoritative —
   the whole UI renders from it before any metadata arrives — and a
   finite duration is adopted only if the file ever supplies one.

   The heading is an <h2>: the theme already prints the page <h1> inside
   .vl_default_breadcrumb directly above it.
   ===================================================================== */
(function () {
  "use strict";

  var SECTION = ".hs-hero";
  var BASE = "https://cybrhawk.com/wp-content/uploads/2026/12/";

  /* ---- Content (edit freely) -----------------------------------------

     Every visible string, URL, timestamp and toggle lives here; the
     builder hard-codes none of them. Headline and lede are DRAFTS
     pending client approval. An empty `captions` ships no <track> and
     removes the CC button rather than leaving a dead control.
     -------------------------------------------------------------------- */
  var CONTENT = {

    // Empty strings are not rendered. Removed at the client's request;
    // the original copy is kept here so restoring either is one edit.
    eyebrow: "",                  // was "PRODUCT WALKTHROUGH · 28:06"
    title: ["See HawkStrike", "run a full assessment."],   // line 2 is accented
    lede: "Twenty-eight minutes inside the console — deploy an agent, define scope, run the scan, triage the findings, and map them to ISO 27001. No signup, no edited highlight reel.",   // DRAFT
    primary: { label: "Book a live demo", href: "https://cybrhawk.com/request-for-demo/" },
    // TODO: add id="hs-why" to the existing "Why Choose HawkStrike?" container.
    secondary: { label: "Read the platform overview", href: "#hs-why" },
    meta: "",                     // was "11 screens · 1080p · recorded on a live tenant"
    frame: { label: "hawkstrike / console", state: "RECORDED SESSION" },

    // Authoritative. 28:06 — the file itself reports no duration.
    duration: 1686,

    video: {
      // TODO: upload the three derived files (see "Asset prep" in HawkStrike.html).
      // Each is optional: a 404 falls through to the next <source>, and the
      // original WebM below is the one that exists today.
      mp4: BASE + "HawkStrike-US.mp4",
      webm: BASE + "HawkStrike-US-fixed.webm",
      webmOriginal: BASE + "HawkStrike-US.webm",
      poster: BASE + "HawkStrike-poster.webp",
      captions: "",                 // e.g. BASE + "HawkStrike-US.en.vtt"
      size: "36 MB",
      // Same-origin on the live site, so this costs nothing there and is
      // what a cross-origin VTT track will need. Blank it to preview the
      // harness from file:// — the uploads folder sends no CORS headers.
      crossOrigin: "anonymous"
    },

    play: { label: "Play the walkthrough", sub: "28:06 · 1080p" },
    replay: "Watch it again",
    errorText: "This browser can’t play the recording inline.",
    errorLink: "Open the walkthrough (36 MB, WebM)",
    rates: [0.75, 1, 1.25, 1.5, 2],

    // Sampled from the recording, ±15 s — verify against the narration
    // before launch. Names are the on-screen page titles. (The brief's 07,
    // "Vulnerability findings", is merged into 06 where it belongs
    // narratively, which is what makes the eyebrow's "11 screens" true.)
    chapters: [
      { t: 0,    name: "Security Dashboard" },
      { t: 285,  name: "Agents — deploy and enroll" },
      { t: 660,  name: "Targets — define scope" },
      { t: 680,  name: "Assets — inventory and detail" },
      { t: 1155, name: "New scan — scope and framework" },
      { t: 1260, name: "Scans — run and track" },
      { t: 1365, name: "Scheduled scans" },
      { t: 1440, name: "Findings" },
      { t: 1500, name: "Reports" },
      { t: 1560, name: "Compliance — ISO/IEC 27001:2022" },
      { t: 1620, name: "Integrations" }
    ]
  };

  /* ---- Icons: 24px, stroked, decorative ------------------------------ */
  var I = {
    play:   '<path d="M8 5l11 7-11 7z"/>',
    pause:  '<path d="M9 5v14M15 5v14"/>',
    replay: '<path d="M2 4v6h6"/><path d="M4.5 15a9 9 0 1 0 1.1-9.4L2 10"/>',
    back:   '<path d="M2 4v6h6"/><path d="M4.5 15a9 9 0 1 0 1.1-9.4L2 10"/><text x="12.5" y="15" font-size="8.5" stroke="none" fill="currentColor" text-anchor="middle">10</text>',
    fwd:    '<path d="M22 4v6h-6"/><path d="M19.5 15a9 9 0 1 1-1.1-9.4L22 10"/><text x="11.5" y="15" font-size="8.5" stroke="none" fill="currentColor" text-anchor="middle">10</text>',
    muted:  '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>',
    vol:    '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/>',
    cc:     '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M10 10.6a2.6 2.6 0 1 0 0 2.8M17.8 10.6a2.6 2.6 0 1 0 0 2.8"/>',
    pip:    '<rect x="2" y="4" width="20" height="16" rx="2.5"/><rect x="12" y="12" width="8" height="6" rx="1.5"/>',
    full:   '<path d="M8 3H3v5M16 3h5v5M16 21h5v-5M8 21H3v-5"/>',
    exit:   '<path d="M3 8h5V3M21 8h-5V3M21 16h-5v5M3 16h5v5"/>',
    spin:   '<circle cx="12" cy="12" r="9" stroke-opacity=".25"/><path d="M21 12a9 9 0 0 0-9-9"/>'
  };

  function icon(n) {
    return '<svg class="hs-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      I[n] + "</svg>";
  }

  /* ---- Helpers -------------------------------------------------------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return "&#" + c.charCodeAt(0) + ";";
    });
  }

  // mm:ss under an hour, h:mm:ss above it. Anything non-finite reads "--:--",
  // so a missing duration never renders as NaN:NaN or Infinity.
  function fmt(s) {
    if (s === null || !isFinite(s) || s < 0) return "--:--";
    s = Math.floor(s);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), q = s % 60;
    return (h ? h + ":" : "") + (m < 10 ? "0" : "") + m + ":" + (q < 10 ? "0" : "") + q;
  }

  // "12 minutes 30 seconds", for aria-valuetext and the big play label.
  function spoken(s) {
    if (!isFinite(s) || s < 0) return "unknown length";
    s = Math.floor(s);
    var m = Math.floor(s / 60), q = s % 60;
    return m + (m === 1 ? " minute " : " minutes ") + q + (q === 1 ? " second" : " seconds");
  }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function reduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function chapterAt(t) {
    var c = CONTENT.chapters, i;
    for (i = c.length - 1; i >= 0; i--) if (t >= c[i].t) return i;
    return 0;
  }

  /* ---- Markup --------------------------------------------------------- */
  function markup() {
    var v = CONTENT.video,
        dur = CONTENT.duration,
        ch = CONTENT.chapters,
        saver = !!(navigator.connection && navigator.connection.saveData),
        out = [], i;

    // Source order is "smallest file that this browser can actually decode",
    // NOT "most compatible first": a browser plays the FIRST source it can
    // handle, so putting the 52 MB MP4 first would hand it to Chrome,
    // Firefox and Edge too. Each `type` carries its codecs, so a Safari that
    // cannot do VP9 skips both WebM entries outright instead of fetching one
    // and failing. Any entry that 404s falls through to the next.
    var WEBM = 'video/webm; codecs=&quot;vp9,vorbis&quot;';
    var MP4 = 'video/mp4; codecs=&quot;avc1.640032,mp4a.40.2&quot;';
    var src = [];
    if (v.webm) src.push('<source src="' + esc(v.webm) + '" type="' + WEBM + '">');
    if (v.webmOriginal) src.push('<source src="' + esc(v.webmOriginal) + '" type="' + WEBM + '">');
    if (v.mp4) src.push('<source src="' + esc(v.mp4) + '" type="' + MP4 + '">');

    // Seek segments: one per chapter, flex-grown by its own length, so the
    // track reads as the chapter map. flex-grow absorbs the 1px gaps.
    var segs = [];
    for (i = 0; i < ch.length; i++) {
      segs.push('<span class="hs-seg" style="flex-grow:' +
        ((i + 1 < ch.length ? ch[i + 1].t : dur) - ch[i].t) +
        '"><i class="hs-seg__fill"></i></span>');
    }

    var rail = [];
    for (i = 0; i < ch.length; i++) {
      rail.push(
        '<li><button type="button" class="hs-rail__item" data-t="' + ch[i].t + '"' +
        (i === 0 ? ' aria-current="true"' : "") + ' style="--d:' + (520 + i * 70) + 'ms">' +
          '<span class="hs-rail__n">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
          '<span class="hs-rail__name">' + esc(ch[i].name) + "</span>" +
          '<span class="hs-rail__t">' + fmt(ch[i].t) + "</span>" +
        "</button></li>"
      );
    }

    out.push(
      '<div class="hs-hero__bg" aria-hidden="true"><span class="hs-hero__grid"></span><span class="hs-hero__glow"></span></div>',
      '<div class="hs-hero__inner">',

        '<div class="hs-hero__copy">',
          (CONTENT.eyebrow
            ? '<p class="hs-eyebrow hs-anim"><span class="hs-eyebrow__mark" aria-hidden="true"></span>' + esc(CONTENT.eyebrow) + "</p>"
            : ""),
          '<h2 class="hs-title" id="hs-hero-title">' +
            '<span class="hs-anim" style="--d:80ms">' + esc(CONTENT.title[0]) + "</span> " +
            '<span class="hs-anim hs-title__accent" style="--d:160ms">' + esc(CONTENT.title[1]) + "</span></h2>",
          '<p class="hs-lede hs-anim" style="--d:260ms">' + esc(CONTENT.lede) + "</p>",
          '<div class="hs-actions hs-anim" style="--d:360ms">' +
            '<a class="hs-cta hs-cta--primary" href="' + esc(CONTENT.primary.href) + '" data-hs-cta="hero-primary">' + esc(CONTENT.primary.label) + "</a>" +
            '<a class="hs-cta hs-cta--ghost" href="' + esc(CONTENT.secondary.href) + '" data-hs-cta="hero-secondary">' + esc(CONTENT.secondary.label) + "</a>" +
          "</div>",
          (CONTENT.meta
            ? '<p class="hs-meta hs-anim" style="--d:440ms">' + esc(CONTENT.meta) + "</p>"
            : ""),
        "</div>",

        '<figure class="hs-player hs-anim hs-anim--frame" data-state="idle" tabindex="-1" style="--d:220ms">',
          '<figcaption class="hs-player__bar">' +
            '<span class="hs-player__name">' + esc(CONTENT.frame.label) + "</span>" +
            '<span class="hs-player__state"><i aria-hidden="true"></i>' + esc(CONTENT.frame.state) + "</span>" +
          "</figcaption>",

          '<div class="hs-player__stage">',
            '<video class="hs-video" id="hs-video" preload="none" playsinline controls' +
              (v.crossOrigin ? ' crossorigin="' + esc(v.crossOrigin) + '"' : "") +
              (v.poster ? ' poster="' + esc(v.poster) + '"' : "") + ">" +
              src.join("") +
              (v.captions ? '<track kind="captions" srclang="en" label="English" src="' + esc(v.captions) + '" default>' : "") +
              '<p class="hs-video__fallback"><a href="' + esc(v.webmOriginal) + '">' + esc(CONTENT.errorLink) + "</a></p>" +
            "</video>",
            '<button type="button" class="hs-bigplay" aria-label="' + esc(CONTENT.play.label + ", " + spoken(CONTENT.duration)) + '">' +
              '<span class="hs-bigplay__ic">' + icon("play") + "</span>" +
              '<span class="hs-bigplay__tx">' + esc(CONTENT.play.label) +
                "<small>" + esc(CONTENT.play.sub) + (saver ? " · " + esc(v.size) : "") + "</small></span>" +
            "</button>",
            '<div class="hs-player__spinner" role="status" aria-live="polite" hidden>' + icon("spin") + '<span class="hs-sr">Loading</span></div>',
            '<div class="hs-player__err" hidden><p>' + esc(CONTENT.errorText) + '</p><a href="' + esc(v.webmOriginal) + '">' + esc(CONTENT.errorLink) + "</a></div>",
          "</div>",

          '<div class="hs-ctl" role="group" aria-label="Video player controls">',
            '<div class="hs-ctl__seek">',
              '<div class="hs-seek__buffered" aria-hidden="true"></div>',
              '<div class="hs-seek__segments" aria-hidden="true">' + segs.join("") + "</div>",
              '<input class="hs-seek__input" type="range" min="0" max="' + dur + '" step="1" value="0" ' +
                'aria-label="Seek" aria-valuetext="0 seconds of ' + spoken(dur) + ', chapter 1, ' + esc(ch[0].name) + '">',
              '<div class="hs-seek__tip" aria-hidden="true" hidden></div>',
            "</div>",
            '<div class="hs-ctl__row">',
              '<button type="button" class="hs-btn hs-btn--play" aria-label="Play">' + icon("play") + "</button>",
              '<button type="button" class="hs-btn hs-btn--back" aria-label="Back 10 seconds">' + icon("back") + "</button>",
              '<button type="button" class="hs-btn hs-btn--fwd" aria-label="Forward 10 seconds">' + icon("fwd") + "</button>",
              '<p class="hs-time"><span class="hs-time__now">00:00</span><span class="hs-time__sep" aria-hidden="true"> / </span><span class="hs-time__dur">' + fmt(dur) + "</span></p>",
              '<div class="hs-vol">' +
                '<button type="button" class="hs-btn hs-btn--mute" aria-label="Mute" aria-pressed="false">' + icon("vol") + "</button>" +
                '<input class="hs-vol__input" type="range" min="0" max="100" step="1" value="100" aria-label="Volume">' +
              "</div>",
              '<button type="button" class="hs-btn hs-btn--cc" aria-label="Captions" aria-pressed="false">' + icon("cc") + "</button>",
              '<div class="hs-rate">' +
                '<button type="button" class="hs-btn hs-btn--rate" aria-haspopup="true" aria-expanded="false" aria-label="Playback speed">1&#215;</button>' +
                '<div class="hs-rate__menu" role="menu" hidden></div>' +
              "</div>",
              '<button type="button" class="hs-btn hs-btn--pip" aria-label="Picture in picture">' + icon("pip") + "</button>",
              '<button type="button" class="hs-btn hs-btn--full" aria-label="Full screen">' + icon("full") + "</button>",
            "</div>",
          "</div>",
        "</figure>",

        '<ol class="hs-rail" aria-label="Chapters">' + rail.join("") + "</ol>",
      "</div>"
    );

    return out.join("");
  }

  /* ---- Player controller ---------------------------------------------- */
  function controller(root) {
    function q(s) { return root.querySelector(s); }

    var player = q(".hs-player"),
        video = q(".hs-video"),
        stage = q(".hs-player__stage"),
        track = q(".hs-ctl__seek"),
        seek = q(".hs-seek__input"),
        segs = root.querySelectorAll(".hs-seg"),
        fills = root.querySelectorAll(".hs-seg__fill"),
        buf = q(".hs-seek__buffered"),
        tip = q(".hs-seek__tip"),
        tNow = q(".hs-time__now"),
        tDur = q(".hs-time__dur"),
        bPlay = q(".hs-btn--play"),
        bMute = q(".hs-btn--mute"),
        vol = q(".hs-vol__input"),
        bCC = q(".hs-btn--cc"),
        bRate = q(".hs-btn--rate"),
        menu = q(".hs-rate__menu"),
        bPip = q(".hs-btn--pip"),
        bFull = q(".hs-btn--full"),
        big = q(".hs-bigplay"),
        spin = q(".hs-player__spinner"),
        errBox = q(".hs-player__err"),
        railBox = q(".hs-rail"),
        rail = root.querySelectorAll(".hs-rail__item"),
        ch = CONTENT.chapters;

    var dur = CONTENT.duration,      // authoritative until the file proves otherwise
        preMute = 1,
        hideT = null,
        lastSpoke = 0,
        cur = -1,
        soft = !reduced();

    function state(s) { player.setAttribute("data-state", s); }
    function is(s) { return player.getAttribute("data-state") === s; }

    /* -- paint ---------------------------------------------------------- */
    function paint(t) {
      var i, a, b, n, now;
      for (i = 0; i < fills.length; i++) {
        a = ch[i].t;
        b = (i + 1 < ch.length ? ch[i + 1].t : dur);
        fills[i].style.transform = "scaleX(" + clamp((t - a) / Math.max(b - a, 1), 0, 1) + ")";
      }
      tNow.textContent = fmt(t);

      n = chapterAt(t);
      if (n !== cur) {
        cur = n;
        for (i = 0; i < rail.length; i++) {
          if (i === n) rail[i].setAttribute("aria-current", "true");
          else rail[i].removeAttribute("aria-current");
        }
        // Only while the rail is the scrolling strip (tablet and below);
        // on desktop it is a static grid and this would move the page.
        if (rail[n] && rail[n].scrollIntoView && railBox.scrollWidth > railBox.clientWidth + 2) {
          rail[n].scrollIntoView({ block: "nearest", inline: "center", behavior: soft ? "smooth" : "auto" });
        }
      }

      // Throttled to ~1/s so a screen reader is not flooded.
      now = Date.now();
      if (now - lastSpoke > 1000) {
        lastSpoke = now;
        seek.setAttribute("aria-valuetext",
          spoken(t) + " of " + spoken(dur) + ", chapter " + (n + 1) + ", " + ch[n].name);
      }
    }

    function paintBuffered() {
      var r = video.buffered, end = 0, i;
      for (i = 0; i < r.length; i++) {
        if (r.start(i) <= video.currentTime + 1 && r.end(i) > end) end = r.end(i);
      }
      buf.style.transform = "scaleX(" + clamp(end / dur, 0, 1) + ")";
    }

    function at(t) {
      t = clamp(t, 0, dur);
      try { video.currentTime = t; } catch (e) {}
      seek.value = t;
      paint(t);
    }

    /* -- control visibility: only ever hides while playing --------------- */
    function wake() {
      player.classList.remove("is-hushed");
      if (hideT) { clearTimeout(hideT); hideT = null; }
      if (!soft || !is("playing")) return;
      hideT = setTimeout(function () {
        if (is("playing") && !player.contains(document.activeElement) &&
            menu.hasAttribute("hidden")) {
          player.classList.add("is-hushed");
        }
      }, 2500);
    }

    /* -- playback -------------------------------------------------------- */
    function toggle() {
      var p;
      if (video.paused || video.ended) {
        if (is("idle") || is("ended")) state("loading");
        p = video.play();
        if (p && p["catch"]) {
          p["catch"](function () { state(video.currentTime ? "paused" : "idle"); });
        }
      } else {
        video.pause();
      }
    }

    function closeMenu(back) {
      if (menu.hasAttribute("hidden")) return false;
      menu.setAttribute("hidden", "");
      bRate.setAttribute("aria-expanded", "false");
      if (back) bRate.focus();
      return true;
    }

    function syncPlay(playing) {
      bPlay.innerHTML = icon(playing ? "pause" : "play");
      bPlay.setAttribute("aria-label", playing ? "Pause" : "Play");
    }

    function syncMute() {
      var m = video.muted || video.volume === 0;
      bMute.innerHTML = icon(m ? "muted" : "vol");
      bMute.setAttribute("aria-pressed", m ? "true" : "false");
      bMute.setAttribute("aria-label", m ? "Unmute" : "Mute");
      vol.value = Math.round((video.muted ? 0 : video.volume) * 100);
    }

    function fsOn() { return document.fullscreenElement || document.webkitFullscreenElement; }

    function leaveFs() {
      var x = document.exitFullscreen || document.webkitExitFullscreen;
      if (x) x.call(document);
    }

    function syncFs() {
      var on = !!fsOn();
      bFull.innerHTML = icon(on ? "exit" : "full");
      bFull.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
      if (on) player.classList.add("is-fs"); else player.classList.remove("is-fs");
    }

    /* -- wiring ---------------------------------------------------------- */
    video.removeAttribute("controls");        // the custom bar is live from here
    video.volume = 1;
    tDur.textContent = fmt(dur);

    // Adopt a real duration only when the container actually carries one.
    video.addEventListener("loadedmetadata", function () {
      if (isFinite(video.duration) && video.duration > 0) {
        dur = video.duration;
        seek.max = Math.floor(dur);
        tDur.textContent = fmt(dur);
      }
    });

    video.addEventListener("play", function () { state("playing"); syncPlay(true); wake(); });
    video.addEventListener("pause", function () { if (!is("ended")) state("paused"); syncPlay(false); wake(); });
    video.addEventListener("ended", function () {
      state("ended");
      syncPlay(false);
      big.querySelector(".hs-bigplay__tx").firstChild.nodeValue = CONTENT.replay;
      at(0);
    });
    video.addEventListener("waiting", function () { spin.removeAttribute("hidden"); });
    video.addEventListener("playing", function () { spin.setAttribute("hidden", ""); });
    video.addEventListener("timeupdate", function () {
      if (document.activeElement !== seek) seek.value = video.currentTime;
      paint(video.currentTime);
    });
    video.addEventListener("progress", paintBuffered);
    video.addEventListener("volumechange", syncMute);
    // Unsupported codec or a dead URL: the stage keeps the poster and
    // offers a plain link to the file. Nothing is logged in production.
    video.addEventListener("error", function () {
      state("error");
      if (CONTENT.video.poster) {
        stage.style.background = "#e9edf7 url(" + CONTENT.video.poster + ") center/contain no-repeat";
      }
      errBox.removeAttribute("hidden");
    });

    big.addEventListener("click", toggle);
    bPlay.addEventListener("click", toggle);
    stage.addEventListener("click", function (e) {
      if (e.target === big || big.contains(e.target)) return;
      if (player.focus) player.focus();
      if (!is("idle") && !is("error")) toggle();
    });
    q(".hs-btn--back").addEventListener("click", function () { at(video.currentTime - 10); });
    q(".hs-btn--fwd").addEventListener("click", function () { at(video.currentTime + 10); });

    // Live scrubbing is fine at ~175 kbit/s.
    seek.addEventListener("input", function () { at(+seek.value); });

    // One pointer handler does both jobs: lift the segment under the cursor
    // and place the time/chapter tip, clamped inside the track. Not for touch.
    track.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = track.getBoundingClientRect(),
          x = clamp(e.clientX - r.left, 0, r.width),
          t = (x / r.width) * dur,
          n = chapterAt(t), i;
      for (i = 0; i < segs.length; i++) {
        if (i === n) segs[i].classList.add("is-hot"); else segs[i].classList.remove("is-hot");
      }
      tip.textContent = fmt(t) + " · " + ch[n].name;
      tip.removeAttribute("hidden");
      tip.style.left = clamp(x, 70, Math.max(r.width - 70, 70)) + "px";
    });
    track.addEventListener("pointerleave", function () {
      tip.setAttribute("hidden", "");
      for (var i = 0; i < segs.length; i++) segs[i].classList.remove("is-hot");
    });

    bMute.addEventListener("click", function () {
      if (video.muted || video.volume === 0) {
        video.muted = false;
        video.volume = preMute || 1;
      } else {
        preMute = video.volume;
        video.muted = true;
      }
    });
    vol.addEventListener("input", function () {
      video.volume = vol.value / 100;
      video.muted = vol.value === "0";
      if (video.volume > 0) preMute = video.volume;
    });

    // Captions: no <track>, no button — never a dead control.
    if (!CONTENT.video.captions || !video.textTracks || !video.textTracks.length) {
      bCC.parentNode.removeChild(bCC);
    } else {
      video.textTracks[0].mode = "hidden";
      bCC.addEventListener("click", function () {
        var tt = video.textTracks[0], on = tt.mode !== "showing";
        tt.mode = on ? "showing" : "hidden";
        bCC.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    // Speed menu.
    (function () {
      var html = "", i;
      for (i = 0; i < CONTENT.rates.length; i++) {
        html += '<button type="button" role="menuitemradio" aria-checked="' +
          (CONTENT.rates[i] === 1 ? "true" : "false") + '" data-r="' + CONTENT.rates[i] +
          '">' + CONTENT.rates[i] + "&#215;</button>";
      }
      menu.innerHTML = html;

      bRate.addEventListener("click", function () {
        if (closeMenu(false)) return;
        menu.removeAttribute("hidden");
        bRate.setAttribute("aria-expanded", "true");
        wake();
        var f = menu.querySelector("button");
        if (f) f.focus();
      });
      menu.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("button[data-r]") : null,
            all, i;
        if (!b) return;
        video.playbackRate = +b.getAttribute("data-r");
        bRate.innerHTML = b.innerHTML;
        all = menu.querySelectorAll("button");
        for (i = 0; i < all.length; i++) {
          all[i].setAttribute("aria-checked", all[i] === b ? "true" : "false");
        }
        closeMenu(true);
      });
      document.addEventListener("click", function (e) {
        if (!menu.contains(e.target) && e.target !== bRate && !bRate.contains(e.target)) {
          closeMenu(false);
        }
      });
    })();

    // PiP: no support, no button.
    if (!document.pictureInPictureEnabled || video.disablePictureInPicture) {
      bPip.parentNode.removeChild(bPip);
    } else {
      bPip.addEventListener("click", function () {
        var p;
        if (document.pictureInPictureElement) { document.exitPictureInPicture(); return; }
        p = video.requestPictureInPicture && video.requestPictureInPicture();
        if (p && p["catch"]) p["catch"](function () {});
      });
    }

    // Fullscreen on the figure, so the custom bar comes along. iPhone Safari
    // only ever goes fullscreen on the video element itself.
    bFull.addEventListener("click", function () {
      if (fsOn()) { leaveFs(); return; }
      var r = player.requestFullscreen || player.webkitRequestFullscreen;
      if (r) r.call(player);
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    });
    document.addEventListener("fullscreenchange", syncFs);
    document.addEventListener("webkitfullscreenchange", syncFs);

    // Chapter rail: seek, then play.
    (function () {
      function go() {
        at(+this.getAttribute("data-t"));
        if (video.paused) toggle();
      }
      for (var i = 0; i < rail.length; i++) rail[i].addEventListener("click", go);
    })();

    // Keyboard, scoped to the player so the page keeps Space-to-scroll.
    player.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key, n, done = true;
      // The two sliders own their own arrows, or the volume control would
      // scrub the video instead of changing the volume.
      if (e.target && e.target.type === "range" && k.indexOf("Arrow") === 0) return;
      if (k === " " || k === "Spacebar" || k === "k" || k === "K") toggle();
      else if (k === "ArrowLeft") at(video.currentTime - 5);
      else if (k === "ArrowRight") at(video.currentTime + 5);
      else if (k === "j" || k === "J") at(video.currentTime - 10);
      else if (k === "l" || k === "L") at(video.currentTime + 10);
      else if (k === "ArrowUp") { video.muted = false; video.volume = clamp(video.volume + 0.1, 0, 1); }
      else if (k === "ArrowDown") video.volume = clamp(video.volume - 0.1, 0, 1);
      else if (k === "m" || k === "M") bMute.click();
      else if (k === "f" || k === "F") bFull.click();
      else if ((k === "c" || k === "C") && bCC.parentNode) bCC.click();
      else if (k === "Home") at(0);
      else if (k === "End") at(dur - 1);
      else if (k === "Escape") { if (!closeMenu(true) && fsOn()) leaveFs(); }
      else if (k.length === 1 && k >= "0" && k <= "9") { n = +k; at(dur * n / 10); }
      else done = false;
      if (done) { e.preventDefault(); wake(); }
    });

    // Never auto-resume: both of these only ever pause.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        if (!es[es.length - 1].isIntersecting && !video.paused) video.pause();
      }, { threshold: 0 }).observe(player);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && !video.paused) video.pause();
    });

    player.addEventListener("pointermove", wake);
    player.addEventListener("focusin", wake);
    player.addEventListener("pointerleave", function () {
      if (is("playing") && soft) player.classList.add("is-hushed");
    });

    syncMute();
    syncFs();
    paint(0);
  }

  /* ---- Mount ----------------------------------------------------------- */
  function build() {
    var root = document.querySelector(SECTION), host;
    if (!root) return false;
    if (root.querySelector(".hs-player")) return true;      // idempotent

    root.setAttribute("aria-labelledby", "hs-hero-title");
    host = root.querySelector(".e-con-inner") || root;
    host.insertAdjacentHTML("beforeend", markup());

    try {
      controller(root);
    } catch (err) {
      // The native `controls` attribute is still on the <video> unless the
      // controller got far enough to remove it, so the player stays usable.
      if (window.console) console.error("HS: the walkthrough player failed to wire up.", err);
    }

    // Entrance. The resting style IS the final state and .is-armed is what
    // hides, so a skipped observer leaves everything visible.
    if (!reduced() && "IntersectionObserver" in window &&
        !(document.body && document.body.classList.contains("elementor-editor-active"))) {
      root.classList.add("is-armed");
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        root.classList.add("is-in");
        io.disconnect();
      }, { threshold: 0.12 });
      io.observe(root);
    }
    return true;
  }

  function init() {
    try {
      if (build()) return;
      // In the Elementor editor the markup is mounted but nothing is watched,
      // so editing stays responsive.
      if (document.body && document.body.classList.contains("elementor-editor-active")) return;
      var obs = new MutationObserver(function () { if (build()) obs.disconnect(); });
      obs.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 10000);
    } catch (err) {
      if (window.console) console.error("HS: the walkthrough hero failed to build.", err);
    }
  }

  // The snippet may run before or after DOMContentLoaded.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
