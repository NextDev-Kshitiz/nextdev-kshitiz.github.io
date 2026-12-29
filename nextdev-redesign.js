/* NEXTDEV / CINEMATIC ENGINEERING SYSTEM */
(() => {
  "use strict";
  if (window.__NEXTDEV_CINEMATIC_V1__) return;
  window.__NEXTDEV_CINEMATIC_V1__ = true;
  const root = document.documentElement, body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Preloader progress is based on real critical image, window and font milestones.
  const preloader = document.querySelector(".nd-preloader");
  const progressFill = document.querySelector(".nd-boot-fill");
  const progressText = document.querySelector("[data-boot-percent]");
  const progressTrack = document.querySelector(".nd-boot-track");
  const statusText = document.querySelector("[data-boot-status]");
  const skipBoot = document.querySelector("[data-boot-skip]");
  if (preloader) {
    const images = Array.from(document.images).filter(img => img.loading !== "lazy");
    let loadedImages = images.filter(img => img.complete).length;
    let windowLoaded = document.readyState === "complete";
    let fontsReady = !document.fonts;
    const updateBoot = () => {
      const imagePart = images.length ? loadedImages / images.length : 1;
      const value = Math.min(99, Math.round(imagePart * 55 + (windowLoaded ? 30 : 0) + (fontsReady ? 15 : 0)));
      root.style.setProperty("--nd-boot-progress", value + "%");
      if (progressText) progressText.textContent = String(value).padStart(2, "0") + "%";
      if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(value));
      if (statusText) statusText.textContent = !windowLoaded ? "LOADING ASSETS" : !fontsReady ? "CALIBRATING TYPE" : "SYSTEM CHECK";
      if (windowLoaded && fontsReady && loadedImages >= images.length) {
        root.style.setProperty("--nd-boot-progress", "100%");
        if (progressText) progressText.textContent = "100%";
        if (progressTrack) progressTrack.setAttribute("aria-valuenow", "100");
        if (statusText) statusText.textContent = "SYSTEM READY";
        requestAnimationFrame(() => requestAnimationFrame(() => preloader.classList.add("is-done")));
      }
    };
    images.forEach(img => {
      if (img.complete) return;
      img.addEventListener("load", () => { loadedImages++; updateBoot(); }, { once: true });
      img.addEventListener("error", () => { loadedImages++; updateBoot(); }, { once: true });
    });
    window.addEventListener("load", () => { windowLoaded = true; updateBoot(); }, { once: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fontsReady = true; updateBoot(); });
    if (skipBoot) skipBoot.addEventListener("click", () => preloader.classList.add("is-done"));
    updateBoot();
    window.setTimeout(() => preloader.classList.add("is-done"), 9000);
  }

  // Original CSS-rendered aerospace/turbine-inspired hero artwork.
  const hero = document.querySelector(".hero");
  if (hero && !hero.querySelector(".nd-hero-engine")) {
    const engine = document.createElement("div");
    engine.className = "nd-hero-engine";
    engine.setAttribute("aria-hidden", "true");
    const blades = Array.from({ length: 9 }, () => '<i class="nd-engine-blade"></i>').join("");
    engine.innerHTML = '<div class="nd-engine-shell"></div><div class="nd-engine-rotor">' + blades +
      '<div class="nd-engine-hub"></div></div><div class="nd-engine-cross"></div>' +
      '<div class="nd-engine-label">AERO / CORE 001<b>FLOW STATE — NOMINAL</b></div>';
    hero.appendChild(engine);
    const data = document.createElement("div");
    data.className = "nd-hero-data";
    data.setAttribute("aria-hidden", "true");
    data.innerHTML = '<span><i></i> SYSTEM / <strong>ENGINEERING</strong></span><span>MODE / <strong>EXPERIMENTAL</strong></span><span>OUTPUT / <strong>IN PROGRESS</strong></span>';
    hero.appendChild(data);
  }

  // The side light and the hero rotor share the exact document scroll timeline.
  const rail = document.createElement("div");
  rail.className = "nd-light-rail";
  rail.setAttribute("aria-hidden", "true");
  rail.innerHTML = '<span class="nd-light-fill"></span>';
  body.appendChild(rail);
  const scrollScenes = Array.from(document.querySelectorAll(".scene"));
  let queued = false;
  const updateScroll = () => {
    const max = Math.max(1, root.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    root.style.setProperty("--nd-scroll", progress.toFixed(4));
    root.style.setProperty("--nd-rotation", (progress * 220).toFixed(2) + "deg");
    root.style.setProperty("--nd-shell-a", (progress * 35).toFixed(2) + "deg");
    root.style.setProperty("--nd-shell-b", (progress * -45).toFixed(2) + "deg");
    root.style.setProperty("--nd-head-y", (progress * -46).toFixed(2) + "px");
    root.style.setProperty("--nd-head-x", (progress * -12).toFixed(2) + "px");
    root.style.setProperty("--nd-head-scale", (1 - progress * .035).toFixed(4));
    root.style.setProperty("--nd-heading-space", (-.095 + progress * .012).toFixed(4) + "em");
    root.style.setProperty("--nd-engine-y", (progress * 24).toFixed(2) + "px");
    // Every scene shares one continuous scroll coordinate. Progress reverses
    // naturally when the visitor scrolls upward; no timed reveal is involved.
    scrollScenes.forEach(scene => {
      const rect = scene.getBoundingClientRect();
      const start = window.innerHeight * 0.86;
      const end = -rect.height + window.innerHeight * 0.14;
      const sceneProgress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
      scene.style.setProperty("--nd-scene-progress", sceneProgress.toFixed(4));
      scene.style.setProperty("--nd-scene-shift", ((1 - sceneProgress) * 12).toFixed(2) + "px");
      scene.style.setProperty("--nd-scene-opacity", (0.55 + sceneProgress * 0.45).toFixed(3));
    });
    document.querySelectorAll(".project-slide").forEach(card => {
      const rect = card.getBoundingClientRect();
      const local = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      card.style.setProperty("--nd-depth", ((local - .5) * -3).toFixed(2) + "deg");
    });
    const meter = document.querySelector(".scroll-meter");
    if (meter) meter.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    queued = false;
  };
  const queueScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateScroll);
  };
  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", queueScroll, { passive: true });
  updateScroll();

  // Fine-pointer engineering crosshair; touch devices keep native interactions.
  if (window.matchMedia("(pointer:fine)").matches) {
    const cursor = document.createElement("div");
    cursor.className = "nd-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="nd-cursor-core"></span>';
    body.appendChild(cursor);
    let x = -100, y = -100, raf = 0;
    window.addEventListener("pointermove", event => {
      const target = event.target.closest("a,button,[role='button']");
      if (target) {
        const rect = target.getBoundingClientRect();
        x = event.clientX + (rect.left + rect.width / 2 - event.clientX) * .16;
        y = event.clientY + (rect.top + rect.height / 2 - event.clientY) * .16;
        cursor.classList.add("is-hover");
      } else {
        x = event.clientX; y = event.clientY;
        cursor.classList.remove("is-hover");
      }
      if (raf) return;
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--nd-cursor-x", (x - 17) + "px");
        root.style.setProperty("--nd-cursor-y", (y - 17) + "px");
        cursor.classList.add("is-visible");
        raf = 0;
      });
    }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
  }

  // Morphing transition for internal page navigation, without hijacking anchors.
  const transition = document.createElement("div");
  transition.className = "nd-transition";
  transition.setAttribute("aria-hidden", "true");
  body.appendChild(transition);
  if (!reduceMotion) {
    document.addEventListener("click", event => {
      const link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !/\.html?$/i.test(url.pathname) || url.pathname === location.pathname) return;
      event.preventDefault();
      body.classList.add("nd-page-leaving");
      transition.classList.add("is-active");
      window.setTimeout(() => { location.href = url.href; }, 460);
    });
  }
  window.addEventListener("pageshow", () => {
    body.classList.remove("nd-page-leaving");
    transition.classList.remove("is-active");
  });

  // Optional synthetic mechanical tone. Audio is created only after visitor opt-in.
  let audio = null, soundEnabled = false;
  const soundButton = document.createElement("button");
  soundButton.type = "button";
  soundButton.className = "nd-sound-toggle";
  soundButton.setAttribute("aria-pressed", "false");
  soundButton.innerHTML = "<i></i>SOUND OFF";
  const header = document.querySelector(".site-header");
  const tools = document.createElement("div");
  tools.className = "nd-header-tools";
  tools.appendChild(soundButton);
  if (header) header.appendChild(tools);

  const playStartup = () => {
    if (!soundEnabled || !audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(72, now);
    osc.frequency.exponentialRampToValueAtTime(185, now + .65);
    osc.frequency.exponentialRampToValueAtTime(58, now + 1.35);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(1250, now + .55);
    filter.frequency.exponentialRampToValueAtTime(180, now + 1.4);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.055, now + .18);
    gain.gain.exponentialRampToValueAtTime(.0001, now + 1.45);
    osc.connect(filter).connect(gain).connect(audio.destination);
    osc.start(now); osc.stop(now + 1.5);

    // Filtered noise layer adds a short cooling-fan / turbine air texture.
    const length = Math.floor(audio.sampleRate * 1.5);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) channel[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const noise = audio.createBufferSource();
    const airFilter = audio.createBiquadFilter();
    const airGain = audio.createGain();
    noise.buffer = buffer;
    airFilter.type = "bandpass";
    airFilter.frequency.setValueAtTime(520, now);
    airFilter.frequency.exponentialRampToValueAtTime(1850, now + .55);
    airFilter.frequency.exponentialRampToValueAtTime(360, now + 1.4);
    airFilter.Q.value = .7;
    airGain.gain.setValueAtTime(.0001, now);
    airGain.gain.exponentialRampToValueAtTime(.018, now + .22);
    airGain.gain.exponentialRampToValueAtTime(.0001, now + 1.45);
    noise.connect(airFilter).connect(airGain).connect(audio.destination);
    noise.start(now); noise.stop(now + 1.5);
  };
  soundButton.addEventListener("click", async () => {
    if (!soundEnabled) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) throw new Error("Audio unavailable");
        audio = audio || new AudioContext();
        if (audio.state === "suspended") await audio.resume();
        soundEnabled = true;
        soundButton.setAttribute("aria-pressed", "true");
        soundButton.innerHTML = "<i></i>SOUND ON";
        playStartup();
      } catch (error) {
        soundButton.innerHTML = "<i></i>SOUND UNAVAILABLE";
      }
    } else {
      soundEnabled = false;
      soundButton.setAttribute("aria-pressed", "false");
      soundButton.innerHTML = "<i></i>SOUND OFF";
      if (audio && audio.state === "running") audio.suspend();
    }
  });

  // Project rail controls, progress and mouse-drag navigation.
  const projectRail = document.getElementById("projectRail");
  if (projectRail) {
    const projectCards = Array.from(projectRail.querySelectorAll(".project-slide"));
    const railNext = document.getElementById("railNext");
    const railProgress = document.getElementById("railProgress");
    const railCount = document.getElementById("railCount");
    let dragStart = null, dragMoved = false, suppressClickUntil = 0;
    const syncRail = () => {
      const max = Math.max(0, projectRail.scrollWidth - projectRail.clientWidth);
      const progress = max ? projectRail.scrollLeft / max : 0;
      root.style.setProperty("--nd-rail-progress", (progress * 100).toFixed(1) + "%");
      if (railProgress) railProgress.style.width = (progress * 100).toFixed(1) + "%";
      if (railCount && projectCards.length) {
        const center = projectRail.scrollLeft + projectRail.clientWidth / 2;
        let nearest = 0, distance = Infinity;
        projectCards.forEach((card, index) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const current = Math.abs(cardCenter - center);
          if (current < distance) { distance = current; nearest = index; }
        });
        railCount.textContent = String(nearest + 1).padStart(2, "0") + " / " + String(projectCards.length).padStart(2, "0");
      }
      if (railNext) railNext.disabled = max < 8 || projectRail.scrollLeft >= max - 8;
    };
    if (railNext) railNext.addEventListener("click", () => {
      const first = projectCards[0];
      if (!first) return;
      projectRail.scrollBy({ left: first.getBoundingClientRect().width + 16, behavior: reduceMotion ? "auto" : "smooth" });
    });
    projectRail.addEventListener("scroll", syncRail, { passive: true });
    window.addEventListener("resize", syncRail, { passive: true });
    projectRail.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || projectRail.scrollWidth <= projectRail.clientWidth + 4) return;
      dragStart = { x: event.clientX, scroll: projectRail.scrollLeft, id: event.pointerId };
      dragMoved = false;
    });
    projectRail.addEventListener("pointermove", event => {
      if (!dragStart || event.pointerId !== dragStart.id) return;
      const delta = event.clientX - dragStart.x;
      if (Math.abs(delta) > 5) dragMoved = true;
      if (dragMoved) projectRail.scrollLeft = dragStart.scroll - delta;
    });
    const endDrag = event => {
      if (!dragStart || (event.pointerId !== undefined && event.pointerId !== dragStart.id)) return;
      if (dragMoved) suppressClickUntil = Date.now() + 220;
      dragStart = null;
      syncRail();
    };
    projectRail.addEventListener("pointerup", endDrag);
    projectRail.addEventListener("pointercancel", endDrag);
    window.addEventListener("pointerup", endDrag);
    projectRail.addEventListener("click", event => {
      if (Date.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
    syncRail();
  }

})();