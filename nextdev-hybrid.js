/* NEXTDEV / ND-004 HYBRID INTERACTION ENGINE — vanilla JS, no runtime dependency */
(() => {
  "use strict";
  if (window.__NEXTDEV_HYBRID__) return;
  window.__NEXTDEV_HYBRID__ = true;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer:fine)").matches;
  const root = document.documentElement;
  const body = document.body;

  // A short, skippable identity boot. It closes on real page load, never on a fake timer.
  const boot = document.createElement("div");
  boot.className = "nd-boot";
  boot.setAttribute("role", "status");
  boot.setAttribute("aria-live", "polite");
  boot.innerHTML = '<div class="nd-boot-inner"><div class="nd-boot-top"><span>N/D — NEXTDEV</span><span>FLIGHT DECK / 004</span></div><div class="nd-boot-mark">N/D</div><h2 class="nd-boot-title">ENGINEERING SYSTEMS</h2><p class="nd-boot-status">INITIALISING LOCAL EXPERIENCE…</p><button class="nd-boot-skip" type="button">SKIP INTRO ↗</button></div>';
  body.prepend(boot);
  let bootDone = false;
  const closeBoot = () => {
    if (bootDone) return;
    bootDone = true;
    boot.style.opacity = "0";
    boot.style.visibility = "hidden";
    window.setTimeout(() => boot.remove(), 380);
  };
  $(".nd-boot-skip", boot).addEventListener("click", closeBoot);
  if (document.readyState === "complete") closeBoot();
  else window.addEventListener("load", closeBoot, { once: true });
  window.setTimeout(closeBoot, 2600);

  // Shared document progress, pinned flight-deck zoom and contextual scene position.
  const rail = document.createElement("div");
  rail.className = "nd-progress-rail";
  rail.setAttribute("aria-hidden", "true");
  rail.innerHTML = "<span></span>";
  body.appendChild(rail);
  const sceneIndex = document.createElement("div");
  sceneIndex.className = "nd-scene-index";
  sceneIndex.setAttribute("aria-hidden", "true");
  sceneIndex.innerHTML = 'NEXTDEV / <b>00</b>';
  body.appendChild(sceneIndex);
  const sceneNodes = $$(".intro, .nd-flight-section, .work-section, .about-section, .academy-section, .nd-lab-section, .closing-section");
  const flight = $(".nd-flight-section");
  let scrollQueued = false;
  const updateScroll = () => {
    const max = Math.max(1, root.scrollHeight - innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / max));
    root.style.setProperty("--nd-progress", progress.toFixed(4));
    let active = 0;
    sceneNodes.forEach((node, index) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < innerHeight * .56) active = index + 1;
    });
    const number = $("b", sceneIndex);
    if (number) number.textContent = String(active).padStart(2, "0");
    if (flight) {
      const top = flight.getBoundingClientRect().top + scrollY;
      const range = Math.max(1, flight.offsetHeight - innerHeight);
      const local = Math.min(1, Math.max(0, (scrollY - top) / range));
      root.style.setProperty("--nd-flight-progress", local.toFixed(4));
      const flightValue = $("[data-flight-value]", flight);
      if (flightValue) flightValue.textContent = String(Math.round(local * 100)).padStart(2, "0") + "%";
    }
    // Low-cost image-plane parallax in the project rail.
    $$(".project-card .card-art").forEach(art => {
      const rect = art.getBoundingClientRect();
      const local = (rect.top + rect.height / 2 - innerHeight / 2) / Math.max(innerHeight, 1);
      art.style.setProperty("--nd-card-parallax", (Math.max(-1, Math.min(1, local)) * -8).toFixed(2) + "px");
    });
    scrollQueued = false;
  };
  const queueScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScroll);
  };
  addEventListener("scroll", queueScroll, { passive: true });
  addEventListener("resize", queueScroll, { passive: true });
  updateScroll();

  // Scroll reveal: content remains visible if IntersectionObserver is unavailable or motion is reduced.
  if (!reduce && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("nd-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    $$(".project-card, .about-grid, .academy-grid, .nd-lab-head").forEach(node => observer.observe(node));
  }

  // Kinetic typography / tropism: subtle variable-weight and tracking response on desktop only.
  const headline = $(".intro h1");
  if (headline && finePointer && !reduce) {
    headline.addEventListener("pointermove", event => {
      const rect = headline.getBoundingClientRect();
      const x = (event.clientX - rect.left) / Math.max(1, rect.width);
      const y = (event.clientY - rect.top) / Math.max(1, rect.height);
      root.style.setProperty("--nd-weight", String(Math.round(500 + (1 - y) * 190)));
      headline.style.letterSpacing = (-.105 + x * .018) + "em";
      headline.style.transform = "translate3d(" + ((x - .5) * 5).toFixed(1) + "px," + ((y - .5) * 3).toFixed(1) + "px,0)";
    });
    headline.addEventListener("pointerleave", () => {
      root.style.setProperty("--nd-weight", "650");
      headline.style.letterSpacing = "";
      headline.style.transform = "";
    });
  }

  // 3D project cards and pointer-following spotlight.
  if (finePointer && !reduce) {
    $$(".project-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--nd-spot-x", (x * 100) + "%");
        card.style.setProperty("--nd-spot-y", (y * 100) + "%");
        card.style.setProperty("--nd-spot-opacity", ".95");
        card.style.setProperty("--nd-tilt-x", ((.5 - y) * 5).toFixed(2) + "deg");
        card.style.setProperty("--nd-tilt-y", ((x - .5) * 7).toFixed(2) + "deg");
        card.classList.add("nd-tilting");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--nd-spot-opacity", "0");
        card.style.setProperty("--nd-tilt-x", "0deg");
        card.style.setProperty("--nd-tilt-y", "0deg");
        card.classList.remove("nd-tilting");
      });
    });
  }

  // Intro artwork gets a restrained perspective response; touch keeps the static composition.
  const art = $(".intro-art");
  if (art && finePointer && !reduce) {
    art.addEventListener("pointermove", event => {
      const rect = art.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      art.style.setProperty("--nd-art-x", (-y * 5).toFixed(2) + "deg");
      art.style.setProperty("--nd-art-y", (x * 6).toFixed(2) + "deg");
    });
    art.addEventListener("pointerleave", () => {
      art.style.setProperty("--nd-art-x", "0deg");
      art.style.setProperty("--nd-art-y", "0deg");
    });
  }

  // Magnetic links are deliberately subtle and restricted to larger pointer devices.
  if (finePointer && !reduce) {
    $$(".intro-links .text-link, .closing-link, .main-nav a").forEach(control => {
      control.addEventListener("pointermove", event => {
        const rect = control.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        control.style.transform = "translate3d(" + (dx * .08).toFixed(1) + "px," + (dy * .12).toFixed(1) + "px,0)";
      });
      control.addEventListener("pointerleave", () => { control.style.transform = ""; });
    });
  }

  // Small engineering cursor ring. Native cursor and all controls remain usable.
  if (finePointer && !reduce) {
    const cursor = document.createElement("div");
    cursor.className = "nd-cursor";
    cursor.setAttribute("aria-hidden", "true");
    body.appendChild(cursor);
    let queued = false, cx = -100, cy = -100;
    addEventListener("pointermove", event => {
      cx = event.clientX - 17; cy = event.clientY - 17;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        cursor.style.setProperty("--nd-cursor-x", cx + "px");
        cursor.style.setProperty("--nd-cursor-y", cy + "px");
        cursor.classList.add("is-visible");
        cursor.classList.toggle("is-hover", !!event.target.closest("a,button,[role='button']"));
        queued = false;
      });
    }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
  }

  // Lightweight SVG displacement effect, activated only on hover over the identity artwork.
  const liquid = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  liquid.setAttribute("aria-hidden", "true");
  liquid.setAttribute("width", "0");
  liquid.setAttribute("height", "0");
  liquid.style.position = "absolute";
  liquid.innerHTML = '<filter id="nd-liquid"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="0"/></filter>';
  body.prepend(liquid);
  const displacement = $("#nd-liquid feDisplacementMap");
  if (art && displacement && finePointer && !reduce) {
    art.addEventListener("pointerenter", () => {
      art.classList.add("nd-liquid-active");
      displacement.setAttribute("scale", "9");
    });
    art.addEventListener("pointerleave", () => {
      displacement.setAttribute("scale", "0");
      art.classList.remove("nd-liquid-active");
    });
  }

  // Page wipe only for real same-origin document navigation; in-page anchors remain native.
  const wipe = document.createElement("div");
  wipe.className = "nd-page-wipe";
  wipe.setAttribute("aria-hidden", "true");
  body.appendChild(wipe);
  if (!reduce) {
    document.addEventListener("click", event => {
      const link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !/\.html?$/i.test(url.pathname) || url.pathname === location.pathname) return;
      event.preventDefault();
      body.classList.add("nd-leaving");
      window.setTimeout(() => { location.href = url.href; }, 430);
    });
    addEventListener("pageshow", () => body.classList.remove("nd-leaving"));
  }

  // Interactive mini-lab: step through loop / condition / sort with actual data transformations.
  const lab = $("#ndLab");
  if (lab) {
    const valuesNode = $("#ndLabValues");
    const output = $("#ndLabExplain");
    const status = $("#ndLabStatus");
    const speed = $("#ndLabSpeed");
    const speedLabel = $("#ndLabSpeedValue");
    const orbit = $(".nd-lab-orbit", lab);
    const modeButtons = $$("[data-nd-mode]", lab);
    const stepButton = $("#ndLabStep");
    const resetButton = $("#ndLabReset");
    const initial = [4, 1, 5, 2, 3];
    let values = initial.slice(), mode = "loop", step = 0;
    const explanations = {
      loop: ["Ready. Step through each value once.", "The loop visits the first value: 4.", "Next, it visits 1. A loop repeats a defined action.", "Now it visits 5.", "Then it visits 2.", "Finally it visits 3. The loop has finished."],
      condition: ["Ready. The condition is value > 2.", "4 > 2 is true, so 4 passes.", "1 > 2 is false, so 1 is skipped.", "5 > 2 is true, so 5 passes.", "2 > 2 is false, so 2 is skipped.", "3 > 2 is true, so 3 passes."],
      sort: ["Ready. Sort the values from smallest to largest.", "Compare 4 and 1: 1 comes first.", "Place 2 before 4.", "Place 3 before 4.", "The remaining 5 belongs at the end.", "Sorted output: 1, 2, 3, 4, 5."]
    };
    const render = () => {
      valuesNode.innerHTML = "";
      values.forEach((value, index) => {
        const item = document.createElement("span");
        item.className = "nd-lab-value" + (mode === "loop" && index === step - 1 ? " is-active" : "");
        item.textContent = String(value);
        valuesNode.appendChild(item);
      });
      output.textContent = explanations[mode][Math.min(step, 5)];
      status.textContent = "STEP " + String(step).padStart(2, "0") + " / 05";
      stepButton.disabled = step >= 5;
    };
    const reset = () => { values = initial.slice(); step = 0; render(); };
    modeButtons.forEach(button => button.addEventListener("click", () => {
      mode = button.dataset.ndMode;
      modeButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      reset();
    }));
    stepButton.addEventListener("click", () => {
      if (step >= 5) return;
      step++;
      if (mode === "sort" && step === 5) values = values.slice().sort((a, b) => a - b);
      render();
      playTick();
    });
    resetButton.addEventListener("click", reset);
    speed.addEventListener("input", () => {
      const amount = Number(speed.value);
      speedLabel.textContent = amount.toFixed(1) + "×";
      if (orbit) orbit.style.animationDuration = (12 / amount) + "s";
    });
    reset();
  }

  // Audio is opt-in and generated locally. No autoplay, remote media, or persistent sound.
  let audioContext = null, audioOn = false;
  const audioButton = $("#ndAudioToggle");
  function playTick() {
    if (!audioOn || !audioContext) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.exponentialRampToValueAtTime(280, now + .08);
    gain.gain.setValueAtTime(.025, now);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .09);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + .1);
  }
  if (audioButton) {
    audioButton.addEventListener("click", async () => {
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) throw new Error("Audio unavailable");
        audioContext = audioContext || new AudioCtor();
        if (audioContext.state === "suspended") await audioContext.resume();
        audioOn = !audioOn;
        if (!audioOn) await audioContext.suspend();
        audioButton.setAttribute("aria-pressed", String(audioOn));
        audioButton.querySelector("span").textContent = audioOn ? "SOUND ON — CLICK TO MUTE" : "SOUND OFF — OPTIONAL LAB FEEDBACK";
        if (audioOn) playTick();
      } catch (_) {
        audioButton.querySelector("span").textContent = "AUDIO UNAVAILABLE IN THIS BROWSER";
      }
    });
  }

  // Project rail remains natively scrollable and keyboard accessible; this only reports its position.
  const track = $("#project-track");
  const hint = $(".archive-hint span:last-child");
  if (track && hint) {
    const updateTrack = () => {
      const max = Math.max(1, track.scrollWidth - track.clientWidth);
      const value = Math.round(track.scrollLeft / max * 100);
      hint.textContent = "RAIL / " + String(value).padStart(2, "0") + "%";
    };
    track.addEventListener("scroll", updateTrack, { passive: true });
    updateTrack();
  }
})();