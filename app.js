/* =========================================================
   Interactive Bilingual Children's Storybook — app.js
   ========================================================= */
 
(function () {
  "use strict";
 
  const state = {
    lang: "en",
    screen: "selector",
    sceneIndex: 0,
    isTransitioning: false,
    audioUnlocked: false,
    cueTimers: [],
    rafs: [],
    wingContainers: [],
    voiceEndTimer: null,
    currentScene: null,
    audioCtx: null,
    preloadAudio: [],
    preloadedLangs: new Set(),
    _voicePlayingResolver: null
  };
 
  const screens = {
    selector: document.getElementById("screen-selector"),
    title: document.getElementById("screen-title"),
    book: document.getElementById("screen-book"),
    end: document.getElementById("screen-end")
  };
 
  const elTitleEn = document.getElementById("title-en");
  const elTitleUr = document.getElementById("title-ur");
  const elTitleMain = document.getElementById("title-main");
  const elTitleAuthor = document.getElementById("title-author");
  const btnStart = document.getElementById("btn-start");
  const titleCard = document.querySelector(".title-card");
 
  const pagesViewport = document.getElementById("pages-viewport");
  const subtitleBox = document.getElementById("subtitle-box");
  const tapAdvanceZone = document.getElementById("tap-advance-zone");
  const ringProgress = document.getElementById("ring-progress");
  const ringText = document.getElementById("page-ring-text");
 
  const btnNext = document.getElementById("btn-next");
  const btnBack = document.getElementById("btn-back");
  const btnReplay = document.getElementById("btn-replay");
  const btnHome = document.getElementById("btn-home");
 
  const endTitle = document.getElementById("end-title");
  const endHeading = document.getElementById("end-heading");
  const btnReadAgain = document.getElementById("btn-read-again");
  const btnChangeLang = document.getElementById("btn-change-lang");
  const endButterfly = document.getElementById("end-butterfly");
 
  const audioBgm = document.getElementById("audio-bgm");
  const audioSfx = document.getElementById("audio-sfx");
  const audioTitle = document.getElementById("audio-title");
  const audioVoice = document.getElementById("audio-voice");
 
  const BGM_VOLUME = 0.12;
  const VOICE_DELAY_MS = 700;
  const VOICE_PLAY_TIMEOUT_MS = 1800;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 20;
 
  // Default home positions (override per scene via *Config)
  const FAIRY_HOME_X = 37;
  const FAIRY_HOME_Y = 48;
  const BUTTERFLY_HOME_X = 53;
  const BUTTERFLY_HOME_Y = 38;
  const LIFT_OFF_HOME_X = 47;
  const LIFT_OFF_HOME_Y = 33;
  const QUEEN_HOME_X = 50;
  const QUEEN_HOME_Y = 28;
 
  const TITLE_AUDIO_FILES = {
    en: "assets/audio/en/titlescreen.mp3",
    ur: "assets/audio/ur/titlescreen.mp3"
  };
 
  const SFX_FILES = {
    sfx_page: "assets/audio/sfx_page.mp3",
    sfx_chime: "assets/audio/sfx_chime.mp3",
    sfx_fairy_chime: "assets/audio/sfx_fairy_chime.mp3",
    sfx_fairy_shimmer: "assets/audio/sfx_fairy_shimmer.mp3"
  };
 
  const SFX_MAP = {
    sfx_chime:           { files: [SFX_FILES.sfx_chime],                                    synth: "chime" },
    sfx_finale_chime:    { files: [SFX_FILES.sfx_fairy_chime, SFX_FILES.sfx_chime],         synth: "chime" },
    sfx_fairy_chime:     { files: [SFX_FILES.sfx_fairy_chime],                              synth: "chime" },
    sfx_fairy_shimmer:   { files: [SFX_FILES.sfx_fairy_shimmer, SFX_FILES.sfx_fairy_chime], synth: "chime" },
    sfx_magic_sparkle:   { files: [SFX_FILES.sfx_fairy_shimmer, SFX_FILES.sfx_fairy_chime], synth: "chime" },
    sfx_magic_kiss:      { files: [SFX_FILES.sfx_fairy_shimmer, SFX_FILES.sfx_fairy_chime], synth: "chime" },
    sfx_morning_sun:       { files: [SFX_FILES.sfx_chime],                                    synth: "chime" },
    sfx_soft_wind:       { synth: "wind" },
    sfx_night_transition:{ synth: "wind" },
    sfx_wind_gust:       { synth: "wind" },
    sfx_sigh:            { synth: "sigh" }
  };
 
  const URDU_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
 
  /* ================= INIT ================= */
  function init() {
    if (typeof storyMeta === "undefined" || typeof scenes === "undefined") {
      console.error("storyData.js must be loaded before app.js");
      return;
    }
 
    elTitleEn.textContent = storyMeta.title.en;
    elTitleUr.textContent = storyMeta.title.ur;
 
    audioBgm.src = "assets/audio/bgm.mp3";
    audioBgm.volume = BGM_VOLUME;
    audioBgm.addEventListener("error", () => {});
 
    if (audioTitle) audioTitle.addEventListener("error", () => {});
 
    ringProgress.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
 
    if (endButterfly) {
      endButterfly.addEventListener("error", () => {
        endButterfly.style.display = "none";
      });
    }
 
    updateRotateOverlayLanguage(state.lang);
    preloadAllExtras();
    bindEvents();
  }
 
  function preloadAllExtras() {
    const urls = new Set();
    scenes.forEach((s) => {
      if (s.image) urls.add(s.image);
      (s.flyFrames || []).forEach((u) => urls.add(u));
      if (s.skyFrames) { urls.add(s.skyFrames.a); urls.add(s.skyFrames.b); }
      (s.fairyExitSprites || []).forEach((u) => urls.add(u));
      if (s.midFrame) urls.add(s.midFrame);
      (s.butterflySprites || []).forEach((u) => urls.add(u));
      (s.flowerSprites || []).forEach((u) => urls.add(u));
      (s.fairySprites || []).forEach((u) => urls.add(u));
      (s.queenSprites || []).forEach((u) => urls.add(u));
    });
    urls.forEach((u) => {
      if (!u) return;
      const img = new Image();
      img.src = u;
    });
  }
 
  function preloadAudioForLang(lang) {
    if (!lang || state.preloadedLangs.has(lang)) return;
    state.preloadedLangs.add(lang);
 
    const urls = [];
    scenes.forEach((s) => {
      const u = s.audio && s.audio[lang];
      if (u) urls.push(u);
    });
    if (TITLE_AUDIO_FILES[lang]) urls.push(TITLE_AUDIO_FILES[lang]);
 
    urls.forEach((url) => {
      const a = new Audio();
      a.preload = "auto";
      a.src = url;
      state.preloadAudio.push(a);
    });
  }
 
  /* ================= EVENTS ================= */
  function bindEvents() {
    document.querySelectorAll(".lang-card").forEach((card) => {
      card.addEventListener("click", () => selectLanguage(card.dataset.lang));
    });
 
    btnStart.addEventListener("click", (e) => {
      e.stopPropagation();
      stopTitleAudio();
      unlockAudio();
      playSfx("sfx_chime");
      startBookFromBeginning();
    });
 
    if (titleCard) {
      titleCard.addEventListener("click", (e) => {
        if (state.screen !== "title") return;
        if (e.target.closest("#btn-start")) return;
        playTitleAudio();
      });
    }
 
    btnNext.addEventListener("click", (e) => { e.stopPropagation(); nextScene(); });
    btnBack.addEventListener("click", (e) => { e.stopPropagation(); prevScene(); });
    tapAdvanceZone.addEventListener("click", nextScene);
    btnReplay.addEventListener("click", (e) => { e.stopPropagation(); replayCurrentScene(); });
    btnHome.addEventListener("click", (e) => { e.stopPropagation(); goHome(); });
 
    btnReadAgain.addEventListener("click", () => { unlockAudio(); startBookFromBeginning(); });
    btnChangeLang.addEventListener("click", () => { goHome(); });
 
    audioVoice.addEventListener("playing", () => {
      if (state._voicePlayingResolver) {
        const fn = state._voicePlayingResolver;
        state._voicePlayingResolver = null;
        fn();
      }
    });
 
    audioVoice.addEventListener("ended", () => {
      if (state.screen !== "book" || !state.currentScene) return;
      const sid = Number(audioVoice.dataset.sceneId);
      if (sid !== state.currentScene.id) return;
      clearVoiceEndWatch();
      setAudioEnded(true);
    });
 
    window.addEventListener("keydown", (e) => {
      if (state.screen !== "book") return;
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); nextScene(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prevScene(); }
      else if (e.key === "r" || e.key === "R") { replayCurrentScene(); }
    });
 
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearSceneTimers();
        audioVoice.pause();
        if (audioTitle) audioTitle.pause();
      }
    });
  }
 
  /* ================= TITLE AUDIO ================= */
  function playTitleAudio() {
    if (!audioTitle) return;
    const src = TITLE_AUDIO_FILES[state.lang];
    if (!src) return;
 
    try {
      if (audioTitle.dataset.srcFor !== state.lang) {
        audioTitle.src = src;
        audioTitle.dataset.srcFor = state.lang;
        audioTitle.load();
      }
      audioTitle.volume = 1.0;
      audioTitle.currentTime = 0;
      const p = audioTitle.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }
 
  function stopTitleAudio() {
    if (!audioTitle) return;
    try { audioTitle.pause(); audioTitle.currentTime = 0; } catch (_) {}
  }
 
  /* ================= LANGUAGE & SCREENS ================= */
  function selectLanguage(lang) {
    state.lang = lang;
    stopTitleAudio();
    unlockAudio();
    playSfx("sfx_chime");
    preloadAudioForLang(lang);
    updateRotateOverlayLanguage(lang);
    populateTitleScreen();
    showScreen("title");
    playTitleAudio();
  }
 
  function populateTitleScreen() {
    const isUr = state.lang === "ur";
    elTitleMain.textContent = storyMeta.title[state.lang];
    elTitleMain.classList.toggle("urdu", isUr);
    elTitleMain.setAttribute("dir", isUr ? "rtl" : "ltr");
 
    elTitleAuthor.textContent = isUr
      ? `مصنف: ${storyMeta.author.ur}`
      : `By ${storyMeta.author.en}`;
    elTitleAuthor.classList.toggle("urdu", isUr);
    elTitleAuthor.setAttribute("dir", isUr ? "rtl" : "ltr");
 
    btnStart.textContent = isUr ? "شروع کریں ▶" : "Start Story ▶";
    btnStart.classList.toggle("urdu", isUr);
  }
 
  function updateRotateOverlayLanguage(lang) {
    const enEl = document.getElementById("rotate-text-en");
    const urEl = document.getElementById("rotate-text-ur");
    if (!enEl || !urEl) return;
    if (lang === "ur") { enEl.style.display = "none"; urEl.style.display = "block"; }
    else { enEl.style.display = "block"; urEl.style.display = "none"; }
  }
 
  function showScreen(name) {
    state.screen = name;
    Object.keys(screens).forEach((key) => {
      screens[key].classList.toggle("active", key === name);
    });
  }
 
  function startBookFromBeginning() {
    stopTitleAudio();
    cleanupBook();
    preloadAudioForLang(state.lang);
    showScreen("book");
    startBgm();
    loadScene(0, true);
  }
 
  function goHome() {
    stopTitleAudio();
    cleanupBook();
    showScreen("selector");
  }
 
  function cleanupBook() {
    clearSceneTimers();
    clearVoiceEndWatch();
    setAudioEnded(false);
    stopTitleAudio();
    audioVoice.pause();
    audioVoice.currentTime = 0;
    audioVoice.removeAttribute("src");
    audioVoice.dataset.sceneId = "";
    audioBgm.pause();
    audioBgm.currentTime = 0;
    pagesViewport.innerHTML = "";
    state.currentScene = null;
    state.isTransitioning = false;
  }
 
  function showEndScreen() {
    clearSceneTimers();
    clearVoiceEndWatch();
    setAudioEnded(false);
    stopTitleAudio();
    audioVoice.pause();
    audioVoice.currentTime = 0;
    audioVoice.dataset.sceneId = "";
    audioBgm.pause();
    audioBgm.currentTime = 0;
    pagesViewport.innerHTML = "";
    state.currentScene = null;
    playSfx("sfx_finale_chime");
    populateEndScreen();
    showScreen("end");
  }
 
  function populateEndScreen() {
    const isUr = state.lang === "ur";
    endTitle.textContent = storyMeta.title[state.lang];
    endTitle.classList.toggle("urdu", isUr);
    endTitle.setAttribute("dir", isUr ? "rtl" : "ltr");
 
    endHeading.textContent = isUr ? "اختتام" : "The End";
    endHeading.classList.toggle("urdu", isUr);
    endHeading.setAttribute("dir", isUr ? "rtl" : "ltr");
 
    btnReadAgain.textContent = isUr ? "دوبارہ پڑھیں" : "Read Again";
    btnReadAgain.classList.toggle("urdu", isUr);
 
    btnChangeLang.textContent = isUr ? "زبان بدلیں" : "Change Language";
    btnChangeLang.classList.toggle("urdu", isUr);
  }
 
  /* ================= PAGE RING & BUTTONS ================= */
  function localizeNumber(n) {
    const s = String(n);
    if (state.lang !== "ur") return s;
    return s.replace(/\d/g, (d) => URDU_DIGITS[Number(d)]);
  }
 
  function updatePageRing(index) {
    const cur = index + 1;
    const total = scenes.length;
    const isUr = state.lang === "ur";
 
    ringText.textContent = `${localizeNumber(cur)}/${localizeNumber(total)}`;
    ringText.classList.toggle("urdu", isUr);
    ringText.setAttribute("dir", isUr ? "rtl" : "ltr");
 
    ringProgress.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
    ringProgress.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - cur / total)}`;
  }
 
  function updateBackButton(index) {
    const disabled = index <= 0;
    btnBack.disabled = disabled;
    btnBack.classList.toggle("disabled", disabled);
  }
 
  function setAudioEnded(flag) {
    btnNext.classList.toggle("audio-ended", !!flag);
  }
 
  /* ================= SPRITE HELPERS ================= */
  /**
   * Reads per-sprite position/size/mirror from a scene's *Config object,
   * applies them to the holder, and stores them on the dataset so animation
   * functions can read the "home" position from the same place.
   */
  function applySpriteConfig(holder, cfg) {
    if (!holder || !cfg) return;
 
    if (cfg.x !== undefined) {
        holder.style.left = cfg.x;
        holder.dataset.homeX = cfg.x;
    }
 
    if (cfg.y !== undefined) {
        holder.style.top = cfg.y;
        holder.dataset.homeY = cfg.y;
    }
 
    if (cfg.width !== undefined) {
        holder.style.width = cfg.width;
        holder.dataset.homeWidth = cfg.width;
    }
 
    if (cfg.height !== undefined) {
        holder.style.height = cfg.height;
    }
 
    if (cfg.scale !== undefined) {
        holder.style.setProperty("--sprite-scale", cfg.scale);
    }
 
    if (cfg.rotation !== undefined) {
        holder.dataset.rotation = cfg.rotation;
    }
 
    if (cfg.opacity !== undefined) {
        holder.style.opacity = cfg.opacity;
    }
 
    if (cfg.zIndex !== undefined) {
        holder.style.zIndex = cfg.zIndex;
    }
 
    setSpriteMirror(holder, !!cfg.mirror);
}
 
function setSpriteMirror(holder, mirrored) {
    if (!holder) return;
 
    holder.dataset.mirror = mirrored ? "1" : "0";
 
    holder.querySelectorAll("img").forEach(img => {
        img.style.transform = mirrored
            ? "scaleX(-1)"
            : "scaleX(1)";
    });
}
 
  /**
   * Returns {x, y} numeric percent positions for a sprite. Prefers the
   * dataset values set by applySpriteConfig (from the scene's *Config);
   * falls back to the supplied defaults.
   */
  function getHomeXY(holder, defaultX, defaultY) {
    let x = defaultX;
    let y = defaultY;
    if (holder && holder.dataset.homeX) {
      const v = parseFloat(holder.dataset.homeX);
      if (!isNaN(v)) x = v;
    }
    if (holder && holder.dataset.homeY) {
      const v = parseFloat(holder.dataset.homeY);
      if (!isNaN(v)) y = v;
    }
    return { x, y };
  }
 
  /* ================= SCENE BUILD ================= */
  function makeImg(className, src, onFail) {
    const img = document.createElement("img");
    img.className = className;
    img.alt = "";
    img.addEventListener("error", () => {
      if (onFail) onFail(img);
      else img.remove();
    });
    img.src = src;
    return img;
  }
 
  function buildPageElement(scene) {
    const page = document.createElement("div");
    page.className = "page hidden";
    page.dataset.sceneId = scene.id;
 
    if (scene.image) {
      const baseImg = makeImg("page-img", scene.image, (img) => {
        img.remove();
        const placeholder = document.createElement("div");
        placeholder.className = "page-placeholder";
        placeholder.dataset.role = "base-visual";
        page.insertBefore(placeholder, page.firstChild);
      });
      page.appendChild(baseImg);
    }
 
    const fx = document.createElement("div");
    fx.className = "fx-layer";
 
    if (scene.skyFrames) {
      fx.appendChild(makeImg("fx-sky-a", scene.skyFrames.a, (el) => el.remove()));
      fx.appendChild(makeImg("fx-sky-b", scene.skyFrames.b, (el) => el.remove()));
    }
 
    if (Array.isArray(scene.flyFrames)) {
      scene.flyFrames.forEach((src) => {
        const img = makeImg("fx-frame fx-fairy-frame", src, (el) => el.remove());
        img.style.transform = "translate(-2.5%, -1.5%) scale(1.025)";
        fx.appendChild(img);
      });
    }
 
    if (scene.midFrame) {
      fx.appendChild(makeImg("fx-mid-frame", scene.midFrame, (el) => el.remove()));
    }
 
    if (Array.isArray(scene.fairyExitSprites)) {
      const holder = document.createElement("div");
      holder.className = "fx-fairy-exit";
      const a = document.createElement("img"); a.className = "wing-a"; a.alt = "";
      const b = document.createElement("img"); b.className = "wing-b"; b.alt = "";
      holder.appendChild(a); holder.appendChild(b);
      fx.appendChild(holder);
      setupWingPair(holder, scene.fairyExitSprites);
    }
 
    // ---- Butterfly holder ----
    if (Array.isArray(scene.butterflySprites) && scene.butterflySprites.length) {
      const holder = document.createElement("div");
      holder.className = "fx-butterfly-holder";
      const a = document.createElement("img"); a.className = "wing-a"; a.alt = "";
      const b = document.createElement("img"); b.className = "wing-b"; b.alt = "";
      holder.appendChild(a); holder.appendChild(b);
      fx.appendChild(holder);
      setupWingPair(holder, scene.butterflySprites);
    }
 
    // ---- Multi-frame flower holder (N frames) ----
    if (Array.isArray(scene.flowerSprites) && scene.flowerSprites.length) {
      const holder = document.createElement("div");
      holder.className = "fx-flower-holder";
      holder.dataset.frameCount = String(scene.flowerSprites.length);
      holder.dataset.currentFrame = "0";
 
      scene.flowerSprites.forEach((src, i) => {
        const img = document.createElement("img");
        img.className = "flower-frame";
        img.dataset.frameIndex = String(i);
        img.alt = "";
        img.style.opacity = i === 0 ? "1" : "0";
        img.addEventListener("error", () => {
          if (i === 0) holder.style.display = "none";
        });
        img.src = src;
        holder.appendChild(img);
      });
 
      fx.appendChild(holder);
    }
 
    // ---- Fairy holder ----
    if (Array.isArray(scene.fairySprites) && scene.fairySprites.length) {
      const holder = document.createElement("div");
      holder.className = "fx-fairy-holder";
      const a = document.createElement("img"); a.className = "wing-a"; a.alt = "";
      const b = document.createElement("img"); b.className = "wing-b"; b.alt = "";
      holder.appendChild(a); holder.appendChild(b);
      fx.appendChild(holder);
      setupWingPair(holder, scene.fairySprites);
    }
 
    // ---- Queen holder (new) ----
    if (Array.isArray(scene.queenSprites) && scene.queenSprites.length) {
      const holder = document.createElement("div");
      holder.className = "fx-queen-holder";
      const a = document.createElement("img"); a.className = "wing-a"; a.alt = "";
      const b = document.createElement("img"); b.className = "wing-b"; b.alt = "";
      holder.appendChild(a); holder.appendChild(b);
      fx.appendChild(holder);
      setupWingPair(holder, scene.queenSprites);
    }
    const goldenShimmer = document.createElement("div");
    goldenShimmer.className = "fx-golden-shimmer";
    fx.appendChild(goldenShimmer);
 
    const grass = document.createElement("div"); grass.className = "fx-grass";
    const glow = document.createElement("div"); glow.className = "fx-fairy-glow";
    const sigh = document.createElement("div"); sigh.className = "fx-sigh";
    const sparkle = document.createElement("div"); sparkle.className = "fx-sparkle";
 
    fx.appendChild(grass);
    fx.appendChild(glow);
    fx.appendChild(sigh);
    fx.appendChild(sparkle);
 
    page.appendChild(fx);
    return page;
  }
 
  function setupWingPair(container, sprites) {
    const a = container.querySelector(".wing-a");
    const b = container.querySelector(".wing-b");
    const [aUrl, bUrl] = sprites || [];
 
    if (!a || !aUrl) { container.style.display = "none"; return; }
 
    a.addEventListener("error", () => { container.style.display = "none"; });
    a.src = aUrl;
 
    if (b && bUrl) {
      container.dataset.hasTwo = "1";
      b.addEventListener("error", () => {
        container.dataset.hasTwo = "0";
        b.style.display = "none";
      });
      b.src = bUrl;
    } else if (b) {
      container.dataset.hasTwo = "0";
      b.style.display = "none";
    }
  }
 
  function stopWingFlap(container) {
    if (!container) return;
    if (container._flapId) {
      clearInterval(container._flapId);
      container._flapId = null;
    }
  }
 
  function startWingFlap(container, intervalMs) {
    if (!container || container.style.display === "none") return;
    stopWingFlap(container);
 
    if (!state.wingContainers.includes(container)) {
      state.wingContainers.push(container);
    }
 
    const a = container.querySelector(".wing-a");
    const b = container.querySelector(".wing-b");
    if (!a) return;
 
    if (container.dataset.hasTwo !== "1" || !b) {
      a.style.opacity = "1";
      if (b) b.style.opacity = "0";
      a.classList.add("flap-single");
      return;
    }
 
    a.classList.remove("flap-single");
    let up = true;
    a.style.opacity = "1";
    b.style.opacity = "0";
 
    container._flapId = setInterval(() => {
      if (b.style.display === "none") {
        stopWingFlap(container);
        a.style.opacity = "1";
        a.classList.add("flap-single");
        return;
      }
      up = !up;
      a.style.opacity = up ? "1" : "0";
      b.style.opacity = up ? "0" : "1";
    }, intervalMs);
  }
 
  /* ================= SCENE EXTRAS / PREPARATION ================= */
  function prepareSceneExtras(scene, pageEl) {
    // Sky base state (scene 8)
    if (scene.id === 8) {
      const a = pageEl.querySelector(".fx-sky-a");
      const b = pageEl.querySelector(".fx-sky-b");
      if (a) { a.style.transform = "none"; a.style.filter = "brightness(1) saturate(1)"; }
      if (b) { b.style.opacity = "0"; b.style.transform = "none"; b.style.filter = "brightness(1)"; }
    }
 
    // Per-sprite config (x/y/width/mirror)
    if (scene.fairyConfig)     applySpriteConfig(pageEl.querySelector(".fx-fairy-holder"),     scene.fairyConfig);
    if (scene.butterflyConfig) applySpriteConfig(pageEl.querySelector(".fx-butterfly-holder"), scene.butterflyConfig);
    if (scene.flowerConfig)    applySpriteConfig(pageEl.querySelector(".fx-flower-holder"),    scene.flowerConfig);
    if (scene.queenConfig)     applySpriteConfig(pageEl.querySelector(".fx-queen-holder"),     scene.queenConfig);
    pageEl.querySelectorAll(".flower-frame").forEach((img) => {
      const f = FLOWER_ANCHORS[img.getAttribute("src").split("/").pop().replace(".webp", "")];
      if (!f) return;
      img.style.transformOrigin = `${f.ax}% ${f.ay}%`;
      img.style.translate = `${62 - f.ax}% ${92 - f.ay}%`;
      img.style.scale = f.scale;
    });
 
    // Butterfly starts hidden; lift-off / circle animations reveal it
    if (scene.butterflySprites) {
      const bh = pageEl.querySelector(".fx-butterfly-holder");
      if (bh) bh.style.opacity = "0";
    }
 
    // Queen starts hidden; queenDescend reveals it
    if (scene.queenSprites) {
      const qh = pageEl.querySelector(".fx-queen-holder");
      if (qh) qh.style.opacity = scene.queenPresent ? "1" : "0";
    }
 
    // Keep every two-frame character animated throughout its scene.
    [".fx-fairy-holder", ".fx-butterfly-holder", ".fx-queen-holder", ".fx-fairy-exit"].forEach((selector) => {
      const holder = pageEl.querySelector(selector);
      // The queen beats her wings more slowly than the others.
      if (holder && holder.dataset.hasTwo === "1") {
        startWingFlap(holder, selector === ".fx-queen-holder" ? 450 : 260);
      }
    });
 
    // Fairy behavior — applies to any scene with fairySprites.
    if (scene.fairySprites) {
      const holder = pageEl.querySelector(".fx-fairy-holder");
      if (holder && holder.style.display !== "none") {
        if (scene.fairyBehavior === "enter") {
          // Stay hidden until the fairyEnter cue fires
          holder.style.opacity = "0";
          holder.style.left = "-15%";
          holder.style.top = "115%";
        } else if (scene.fairyBehavior === "hover") {
          startFairyHover(holder);
        }
      }
    }
  }
 
  /* ================= SCENE LOAD ================= */
  function getBaseVisual(pageEl) {
    return pageEl.querySelector(".page-img") || pageEl.querySelector(".page-placeholder");
  }
 
  function loadScene(index, isFirst = false) {
    if (index < 0 || index >= scenes.length) return;
 
    clearSceneTimers();
    clearVoiceEndWatch();
    setAudioEnded(false);
    audioVoice.pause();
    audioVoice.currentTime = 0;
    audioVoice.dataset.sceneId = "";
 
    const scene = scenes[index];
    state.sceneIndex = index;
    state.currentScene = scene;
 
    updatePageRing(index);
    updateBackButton(index);
 
    const pageEl = buildPageElement(scene);
    pagesViewport.appendChild(pageEl);
 
    const existingPages = Array.from(pagesViewport.querySelectorAll(".page"));
    const prevPage = existingPages.find(
      (p) => p !== pageEl && p.classList.contains("active")
    );
 
    requestAnimationFrame(() => {
      if (prevPage && !isFirst) {
        prevPage.classList.remove("active");
        prevPage.classList.add("flip-out");
        playPageTurnSound();
        setTimeout(() => prevPage.remove(), 700);
      } else if (prevPage) {
        prevPage.remove();
      }
 
      pageEl.classList.remove("hidden");
      pageEl.classList.add("active");
      prepareSceneExtras(scene, pageEl);
      setupScenePlayback(scene, pageEl);
    });
  }
 
  function setupScenePlayback(scene, pageEl) {
    playSfx(scene.sfx);
 
    const voiceSrc = scene.audio && scene.audio[state.lang];
    let timelineStarted = false;
 
    const startTimeline = () => {
      if (timelineStarted) return;
      if (state.currentScene !== scene) return;
      timelineStarted = true;
      scheduleBeats(scene, 0);
      scheduleCues(scene.cues || [], pageEl, scene, 0);
      setupVoiceEndWatch(scene, 0);
    };
 
    if (!voiceSrc) {
      startTimeline();
      return;
    }
 
    const voiceTimer = setTimeout(() => {
      audioVoice.pause();
      audioVoice.currentTime = 0;
      audioVoice.src = voiceSrc;
      audioVoice.dataset.sceneId = String(scene.id);
 
      let settled = false;
 
      const fallback = () => {
        if (settled) return;
        settled = true;
        if (state._voicePlayingResolver === fallback) {
          state._voicePlayingResolver = null;
        }
        startTimeline();
      };
 
      state._voicePlayingResolver = fallback;
 
      const fallbackTimer = setTimeout(fallback, VOICE_PLAY_TIMEOUT_MS);
      state.cueTimers.push(fallbackTimer);
 
      const p = audioVoice.play();
      if (p && typeof p.catch === "function") p.catch(fallback);
    }, VOICE_DELAY_MS);
 
    state.cueTimers.push(voiceTimer);
  }
 
  /* ================= SUBTITLES / BEATS ================= */
  function updateSubtitleForBeat(beat) {
    if (!beat) return;
    const isUr = state.lang === "ur";
    subtitleBox.classList.add("beat-fade");
 
    const timer = setTimeout(() => {
      subtitleBox.textContent = beat[state.lang] || "";
      subtitleBox.classList.toggle("urdu", isUr);
      subtitleBox.setAttribute("dir", isUr ? "rtl" : "ltr");
      subtitleBox.classList.remove("beat-fade");
    }, 160);
 
    state.cueTimers.push(timer);
  }
 
  function scheduleBeats(scene, offsetMs = 0) {
    const beats = scene.beats || [];
    if (!beats.length) return;
 
    const starts = (scene.beatStarts && scene.beatStarts[state.lang]) || null;
 
    if (starts && starts.length) {
      beats.forEach((beat, i) => {
        const t = typeof starts[i] === "number" ? starts[i] : 0;
        const atMs = offsetMs + t * 1000;
 
        if (i === 0 && t <= 0.05) {
          updateSubtitleForBeat(beat);
        } else {
          const timer = setTimeout(() => updateSubtitleForBeat(beat), atMs);
          state.cueTimers.push(timer);
        }
      });
      return;
    }
 
    let elapsed = offsetMs + 650;
    beats.forEach((beat, i) => {
      const text = beat[state.lang] || "";
      const ms = Math.max(
        2100,
        Math.min(5200, text.length * (state.lang === "ur" ? 58 : 52))
      );
      if (i === 0) {
        updateSubtitleForBeat(beat);
      } else {
        const timer = setTimeout(() => updateSubtitleForBeat(beat), elapsed);
        state.cueTimers.push(timer);
      }
      elapsed += ms;
    });
  }
 
  /* ================= CUES ================= */
  function resolveCueMs(cue, scene, offsetMs = 0) {
    const starts = (scene.beatStarts && scene.beatStarts[state.lang]) || [];
    const dur = (scene.duration && scene.duration[state.lang]) || 0;
 
    if (typeof cue.at === "number") return offsetMs + cue.at;
    if (typeof cue.fromEndMs === "number" && dur > 0) {
      return offsetMs + Math.max(0, dur * 1000 - cue.fromEndMs);
    }
 
    const beatIdx = Math.max(0, (cue.beat || 1) - 1);
    const beatSec = starts[beatIdx] ?? 0;
    return offsetMs + beatSec * 1000 + (cue.delayMs || 0);
  }
 
  function scheduleCues(cues, pageEl, scene, offsetMs = 0) {
    cues.forEach((cue) => {
      const ms = resolveCueMs(cue, scene, offsetMs);
      const timer = setTimeout(() => {
        if (cue.type === "fx") triggerFx(cue.name, pageEl, scene);
        else if (cue.type === "sfx") playSfx(cue.name);
      }, ms);
      state.cueTimers.push(timer);
    });
  }
 
  /* ================= RAF HELPERS ================= */
  function startRaf(stepFn) {
    const entry = { id: 0 };
    const loop = (ts) => {
      const keep = stepFn(ts);
      if (keep !== false) entry.id = requestAnimationFrame(loop);
    };
    entry.id = requestAnimationFrame(loop);
    state.rafs.push(entry);
    return entry;
  }
 
  /* ================= SKY / MORPH / BUTTERFLY ================= */
  /* Day and night keep trading places, slowly, for the whole scene. */
  function startSkyShift(pageEl) {
    const b = pageEl.querySelector(".fx-sky-b");
    if (!b) return;
    const HALF_MS = 6000;
    b.style.transition = `opacity ${HALF_MS}ms ease-in-out`;
    let night = false;
    const toggle = () => {
      night = !night;
      b.style.opacity = night ? "1" : "0";
      state.cueTimers.push(setTimeout(toggle, HALF_MS));
    };
    void b.offsetWidth;
    toggle();
  }
 
  function showFlowerFrame(holder, index) {
    holder.querySelectorAll(".flower-frame").forEach((img, i) => {
      img.style.opacity = i === index ? "1" : "0";
    });
    holder.dataset.currentFrame = String(index);
  }
 
  /* After the kiss: petals gain a face, then turn into wings. */
  function startFlowerMorph(pageEl) {
    const glow = pageEl.querySelector(".fx-fairy-glow");
    if (glow) glow.classList.add("on");
    const holder = pageEl.querySelector(".fx-flower-holder");
    if (!holder) return;
    showFlowerFrame(holder, 2);
    state.cueTimers.push(setTimeout(() => showFlowerFrame(holder, 3), 1600));
  }
 
  function startFlowerLiftOff(pageEl, scene) {
    const holder = pageEl.querySelector(".fx-butterfly-holder");
    if (!holder || holder.style.display === "none") return;
 
    const home = getHomeXY(holder, LIFT_OFF_HOME_X, LIFT_OFF_HOME_Y);
    holder.classList.remove("flutter");
    holder.classList.add("visible");
    holder.style.opacity = "1";
    const flower = pageEl.querySelector(".fx-flower-holder");
    const from = { x: 47.5, y: 48.5 }; // the flower head
    if (flower) showFlowerFrame(flower, 4); // bare stem stays behind
    holder.style.transition = "none";
    holder.style.left = from.x + "%";
    holder.style.top = from.y + "%";
    holder.style.transform = "translate(-50%, -50%) scale(0.82)";
    void holder.offsetWidth;
    holder.style.transition =
      "opacity 0.35s ease, left 1.8s ease-in-out, top 1.8s ease-out, transform 1.8s ease";
    holder.style.left = home.x + "%";
    holder.style.top = home.y + "%";
    holder.style.transform = "translate(-50%, -50%) scale(1)";
        startWingFlap(holder, 320);
  }
 
  function startButterflyFlapFast(pageEl) {
    const holder = pageEl.querySelector(".fx-butterfly-holder");
    if (!holder || holder.style.display === "none") return;
 
    holder.style.opacity = "1";
    holder.classList.add("visible");
    startWingFlap(holder, 135);
    holder.style.transition = "opacity 0.3s ease";
    holder.classList.add("flutter");
  }
 
  function startButterflyCircle(pageEl) {
    const holder = pageEl.querySelector(".fx-butterfly-holder");
    if (!holder || holder.style.display === "none") return;
 
    holder.classList.add("visible");
    holder.style.opacity = "1";
    if (!holder.style.width) holder.style.width = "12%";
    startWingFlap(holder, 150);
 
    const home = getHomeXY(holder, BUTTERFLY_HOME_X, BUTTERFLY_HOME_Y);
    const cx = home.x;
    const cy = home.y;
    const rx = 25;
    const ry = 15;
 
    const t0 = performance.now();
 
    startRaf((ts) => {
      const t = (ts - t0) / 1000;
      const theta = t * 1.05;
      const x = cx + rx * Math.cos(theta);
      const y = cy + ry * Math.sin(theta);
      const tilt = Math.sin(theta) * 10;
      const scale = 0.95 + 0.08 * Math.sin(theta * 2 + 0.6);
 
      holder.style.left = `${x.toFixed(2)}%`;
      holder.style.top = `${y.toFixed(2)}%`;
      holder.style.transform =
        `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      return true;
    });
  }
 
  /* ================= FAIRY HANDLERS ================= */
  function startFairyEnter(pageEl, scene) {
    const holder = pageEl.querySelector(".fx-fairy-holder");
    if (!holder || holder.style.display === "none") return;
 
    const home = getHomeXY(holder, FAIRY_HOME_X, FAIRY_HOME_Y);
    const START_X = -15;
    const START_Y = 115;
    const DURATION = 2800;
 
    holder.style.left = START_X + "%";
    holder.style.top = START_Y + "%";
    holder.style.transform = "translate(-50%, -50%) rotate(0deg)";
    holder.style.opacity = "1";
 
    startWingFlap(holder, 260);
 
    const t0 = performance.now();
    startRaf((ts) => {
      const p = Math.min(1, (ts - t0) / DURATION);
      const e = 1 - Math.pow(1 - p, 3);
 
      const x = START_X + (home.x - START_X) * e;
      const y = START_Y + (home.y - START_Y) * e;
      const arc = Math.sin(p * Math.PI) * 8;
      const tilt = Math.sin(p * Math.PI * 2) * 10 * (1 - p);
 
      holder.style.left = x.toFixed(2) + "%";
      holder.style.top = (y - arc).toFixed(2) + "%";
      holder.style.transform =
        `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
 
      if (p >= 1) { startFairyHover(holder); return false; }
      return true;
    });
  }
 
  function startFairyHover(holder) {
    if (!holder || holder.style.display === "none") return;
 
    startWingFlap(holder, 380);
 
    const home = getHomeXY(holder, FAIRY_HOME_X, FAIRY_HOME_Y);
    const t0 = performance.now();
 
    startRaf((ts) => {
      const t = (ts - t0) / 1000;
      const x = home.x + Math.sin(t * 1.4) * 2.5;
      const y = home.y + Math.sin(t * 1.8 + 0.6) * 3;
      const tilt = 0;
 
      holder.style.left = x.toFixed(2) + "%";
      holder.style.top = y.toFixed(2) + "%";
      holder.style.transform =
        `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
      return true;
    });
  }
 
  function startFairyLeave(pageEl, scene) {
    const holder = pageEl.querySelector(".fx-fairy-holder");
    if (!holder || holder.style.display === "none") return;
 
    const startX = parseFloat(holder.style.left) || FAIRY_HOME_X;
    const startY = parseFloat(holder.style.top) || FAIRY_HOME_Y;
    const END_X = 115;
    const END_Y = 30;
    const DURATION = 2400;
 
    startWingFlap(holder, 180);
 
    const t0 = performance.now();
    startRaf((ts) => {
      const p = Math.min(1, (ts - t0) / DURATION);
      const e = p * p;
 
      const x = startX + (END_X - startX) * e;
      const y = startY + (END_Y - startY) * e - Math.sin(p * Math.PI) * 8;
      const scale = 1 - 0.5 * p;
      const op = 1 - Math.max(0, (p - 0.55) / 0.45);
      const tilt = 15 * e;
 
      holder.style.left = x.toFixed(2) + "%";
      holder.style.top = y.toFixed(2) + "%";
      holder.style.transform =
        `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      holder.style.opacity = String(Math.max(0, op));
 
      if (p >= 1) { holder.style.display = "none"; return false; }
      return true;
    });
  }
 
  /* ================= QUEEN HANDLER ================= */
  function startQueenDescend(pageEl) {
    const holder = pageEl.querySelector(".fx-queen-holder");
    if (!holder || holder.style.display === "none") return;
 
    const home = getHomeXY(holder, QUEEN_HOME_X, QUEEN_HOME_Y);
    holder.style.left = home.x + "%";
    holder.style.top = home.y + "%";
 
    startWingFlap(holder, 450);
 
    holder.style.transition = "none";
    holder.style.opacity = "0";
    holder.style.transform = "translate(-50%, -200%)";
 
    // Force reflow so the browser commits the starting transform
    void holder.offsetWidth;
 
    requestAnimationFrame(() => {
      holder.style.transition =
        "opacity 0.9s ease, transform 2.2s cubic-bezier(0.2, 0.8, 0.25, 1)";
      holder.style.opacity = "1";
      holder.style.transform = "translate(-50%, -50%)";
    });
  }
 
  /* ================= FLOWER HANDLERS ================= */
  function advanceFlowerFrame(holder) {
    const frames = holder.querySelectorAll(".flower-frame");
    const cur = Number(holder.dataset.currentFrame || 0);
    const next = cur + 1;
    if (next >= frames.length) return false;
    frames[cur].style.opacity = "0";
    frames[next].style.opacity = "1";
    holder.dataset.currentFrame = String(next);
    return true;
  }
 
  function startFlowerSwap(pageEl) {
    const holder = pageEl.querySelector(".fx-flower-holder");
    if (!holder) return;
    advanceFlowerFrame(holder);
  }
 
  function poseFlower(pageEl, pose) {
    const holder = pageEl.querySelector(".fx-flower-holder");
    if (!holder) return;
    holder.classList.remove("droop", "droop-deep", "turn-away", "reach-up");
    holder.classList.add(pose);
  }
 
  /* The queen bends to the flower, kisses it, and straightens up. */
  function queenKiss(pageEl) {
    const queen = pageEl.querySelector(".fx-queen-holder");
    if (!queen || !queen.animate) return;
    const bent = { translate: "6% 5%", rotate: "14deg" };
    queen.animate(
      [{ translate: "0 0", rotate: "0deg" }, { ...bent, offset: 0.4 },
       { ...bent, offset: 0.65 }, { translate: "0 0", rotate: "0deg" }],
      { duration: 2200, easing: "ease-in-out" }
    );
  }
 
  /* ================= FX DISPATCH ================= */
  function triggerFx(name, pageEl, scene) {
    const base = getBaseVisual(pageEl);
    const grass = pageEl.querySelector(".fx-grass");
    const glow = pageEl.querySelector(".fx-fairy-glow");
    const sigh = pageEl.querySelector(".fx-sigh");
    const sparkle = pageEl.querySelector(".fx-sparkle");
 
    switch (name) {
      case "fairiesFloat":
        if (glow) glow.classList.add("on");
        break;
 
      case "grassSway":
      case "flowersHappySway":
        if (grass) grass.classList.add("sway");
        break;
 
      case "sunSpin":
        if (base) base.classList.add("sun-warm");
        break;
 
      case "flowerDroop":
        poseFlower(pageEl, "droop");
        break;
 
      case "flowerDroopDeep":
        poseFlower(pageEl, "droop-deep");
        break;
 
      case "flowerTurnAway":
        poseFlower(pageEl, "turn-away");
        break;
 
      case "flowerReachUp":
        poseFlower(pageEl, "reach-up");
        break;
 
      case "sighPuff":
        if (sigh) sigh.classList.add("puff");
        break;
 
      case "fairyPointUp":
      case "starGlow":
        if (glow) glow.classList.add("on");
        if (sparkle) {
          sparkle.classList.remove("burst");
          void sparkle.offsetWidth;
          sparkle.classList.add("burst");
        }
        break;
 
      case "fairyEnter":
        startFairyEnter(pageEl, scene);
        break;
 
      case "fairyLeave":
        startFairyLeave(pageEl, scene);
        break;
 
      case "flowerSwap":
        startFlowerSwap(pageEl);
        break;
 
      case "dayNightShift":
        startSkyShift(pageEl, scene);
        break;
 
      case "queenDescend":
        startQueenDescend(pageEl);
        if (glow) glow.classList.add("on");
        break;
 
      case "kissSparkleBurst":
        queenKiss(pageEl);
        if (glow) glow.classList.add("on");
        if (sparkle) {
          sparkle.classList.remove("burst");
          void sparkle.offsetWidth;
          sparkle.classList.add("burst");
        }
        break;
 
      case "goldenTransformation": {
        const shimmer = pageEl.querySelector(".fx-golden-shimmer");
 
        if (shimmer) {
            shimmer.classList.remove("active");
            void shimmer.offsetWidth;
            shimmer.classList.add("active");
        }
 
        break;
      }
        
 
      case "flowerMorphStart":
        startFlowerMorph(pageEl);
        break;
 
      case "flowerLiftsOff":
        startFlowerLiftOff(pageEl, scene);
        break;
 
      case "butterflyWingsFlap":
        startButterflyFlapFast(pageEl);
        break;
 
      case "butterflySoarLoop":
        startButterflyWideCircle(pageEl);
        break;
 
      case "fairiesAndFlowersCheer":
        if (grass) grass.classList.add("sway");
        if (glow) glow.classList.add("on");
        break;
 
      default:
        break;
    }
  }
 
  /* ================= AUDIO ================= */
  function getAudioContext() {
    if (!state.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try { state.audioCtx = new Ctx(); } catch (_) { return null; }
    }
    if (state.audioCtx.state === "suspended") {
      const p = state.audioCtx.resume();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    return state.audioCtx;
  }
 
  function unlockAudio() {
    if (state.audioUnlocked) return;
    state.audioUnlocked = true;
    getAudioContext();
  }
 
  function startBgm() {
    if (!audioBgm.src) return;
    audioBgm.volume = BGM_VOLUME;
    audioBgm.currentTime = 0;
    const p = audioBgm.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }
 
  function setupVoiceEndWatch(scene, offsetMs = 0) {
    clearVoiceEndWatch();
    const durSec = (scene.duration && scene.duration[state.lang]) || 8;
    const expectedMs = offsetMs + durSec * 1000 + 350;
    const sid = scene.id;
 
    state.voiceEndTimer = setTimeout(() => {
      if (state.currentScene && state.currentScene.id === sid && state.screen === "book") {
        setAudioEnded(true);
      }
    }, expectedMs);
  }
 
  function clearVoiceEndWatch() {
    if (state.voiceEndTimer) {
      clearTimeout(state.voiceEndTimer);
      state.voiceEndTimer = null;
    }
  }
 
  function playFileSfxList(urls, synthFallback) {
    if (!urls || !urls.length) {
      if (synthFallback) playSynthSfx(synthFallback);
      return;
    }
 
    let idx = 0;
    const tryNext = () => {
      if (idx >= urls.length) {
        if (synthFallback) playSynthSfx(synthFallback);
        return;
      }
      const url = urls[idx++];
      let settled = false;
 
      const onErr = () => {
        if (settled) return;
        settled = true;
        audioSfx.removeEventListener("error", onErr);
        tryNext();
      };
 
      audioSfx.addEventListener("error", onErr);
      audioSfx.src = url;
      audioSfx.currentTime = 0;
 
      const p = audioSfx.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (!settled) { settled = true; audioSfx.removeEventListener("error", onErr); }
        }).catch((err) => {
          if (settled) return;
          settled = true;
          audioSfx.removeEventListener("error", onErr);
          if (err && err.name === "AbortError") return;
          tryNext();
        });
      }
    };
    tryNext();
  }
 
  function playSfx(sfxName) {
    if (!sfxName) return;
    const entry = SFX_MAP[sfxName];
    if (entry) { playFileSfxList(entry.files, entry.synth || null); return; }
    playFileSfxList([SFX_FILES.sfx_chime], "chime");
  }
 
  function playPageTurnSound() {
    playFileSfxList([SFX_FILES.sfx_page], "page");
  }
 
  function playSynthSfx(type) {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
 
      if (type === "chime") {
        [660, 880].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.0001, now + i * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.12 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.45);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.12);
          osc.stop(now + i * 0.12 + 0.5);
        });
      } else if (type === "page") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === "wind") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.linearRampToValueAtTime(190, now + 0.45);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.05, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.55);
      } else if (type === "sigh") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(170, now + 0.5);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.65);
      }
    } catch (_) {}
  }
 
  /* ================= NAVIGATION ================= */
  function nextScene() {
    if (state.isTransitioning) return;
    if (state.screen !== "book") return;
 
    if (state.sceneIndex >= scenes.length - 1) {
      state.isTransitioning = true;
      showEndScreen();
      setTimeout(() => { state.isTransitioning = false; }, 650);
      return;
    }
 
    state.isTransitioning = true;
    loadScene(state.sceneIndex + 1, false);
    setTimeout(() => { state.isTransitioning = false; }, 650);
  }
 
  function prevScene() {
    if (state.isTransitioning) return;
    if (state.screen !== "book") return;
    if (state.sceneIndex <= 0) return;
 
    state.isTransitioning = true;
    loadScene(state.sceneIndex - 1, false);
    setTimeout(() => { state.isTransitioning = false; }, 650);
  }
 
  function replayCurrentScene() {
    const scene = scenes[state.sceneIndex];
    if (!scene) return;
 
    clearSceneTimers();
    clearVoiceEndWatch();
    setAudioEnded(false);
    audioVoice.pause();
    audioVoice.currentTime = 0;
    audioVoice.dataset.sceneId = "";
 
    pagesViewport.querySelectorAll(".page").forEach((p) => p.remove());
 
    const pageEl = buildPageElement(scene);
    pagesViewport.appendChild(pageEl);
 
    requestAnimationFrame(() => {
      pageEl.classList.remove("hidden");
      pageEl.classList.add("active");
      prepareSceneExtras(scene, pageEl);
      setupScenePlayback(scene, pageEl);
    });
  }
 
  function clearSceneTimers() {
    state.cueTimers.forEach((t) => clearTimeout(t));
    state.cueTimers = [];
    clearVoiceEndWatch();
    state.rafs.forEach((entry) => cancelAnimationFrame(entry.id));
    state.rafs = [];
    state.wingContainers.forEach((c) => stopWingFlap(c));
    state.wingContainers = [];
    state._voicePlayingResolver = null;
  }
  function startButterflyWideCircle(pageEl) {
    const holder = pageEl.querySelector(".fx-butterfly-holder");
 
    if (!holder) return;
 
    const home = getHomeXY(holder, 53, 38);
 
    holder.classList.remove("flutter");
    holder.classList.add("visible");
 
    holder.style.opacity = "1";
    holder.style.left = home.x + "%";
    holder.style.top = home.y + "%";
 
    const radiusX = 25;
    const radiusY = 18;
 
    const duration = 8500;
    const startTime = performance.now();
 
    holder.style.transition = "opacity 0.5s ease";
 
    startRaf((now) => {
      const angle = (((now - startTime) % duration) / duration) * Math.PI * 2;
      holder.style.left = home.x + radiusX * Math.cos(angle) + "%";
      holder.style.top = home.y + radiusY * Math.sin(angle) + "%";
      setSpriteMirror(holder, Math.sin(angle) > 0);
      return holder.isConnected;
    });
    startWingFlap(holder, 250);
  }
 
  init();
})();