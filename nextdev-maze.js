/* NEXTDEV / ND-005 ARCHITECTURAL MAZE ENGINE
   Guided spatial layer, accessible destination map, opt-in ambient sound. */
(() => {
  "use strict";
  if (window.__ND_ARCHITECTURAL_MAZE__) return;
  window.__ND_ARCHITECTURAL_MAZE__ = true;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = $(".nd-journey-stage");
  const header = $(".site-header");
  if (!stage || !header) return;

  /* Architectural corridor drawing: vector geometry stays crisp at every size. */
  const architecture = document.createElement("div");
  architecture.className = "nd-maze-architecture";
  architecture.setAttribute("aria-hidden", "true");
  architecture.innerHTML = `
    <svg viewBox="0 0 1440 900" preserveAspectRatio="none" focusable="false">
      <g class="maze-frame">
        <path class="maze-outer" d="M0 0H1440V900H0Z M170 0L410 210H1030L1270 0 M170 900L410 690H1030L1270 900"/>
        <path class="maze-inner" d="M0 130L315 290H1125L1440 130 M0 770L315 610H1125L1440 770"/>
        <path class="maze-inner" d="M0 270L230 365H1210L1440 270 M0 630L230 535H1210L1440 630"/>
        <path class="maze-inner" d="M310 0L520 250V650L310 900 M1130 0L920 250V650L1130 900"/>
        <path class="maze-cross" d="M720 0V900 M0 450H1440"/>
      </g>
      <g class="maze-route-group">
        <path class="maze-route" pathLength="1" d="M-40 740 C180 740 170 600 350 600 S500 720 650 580 S760 360 910 390 S1080 560 1180 400 S1290 180 1480 170"/>
        <circle class="maze-node" cx="350" cy="600" r="5"/>
        <circle class="maze-node" cx="650" cy="580" r="5"/>
        <circle class="maze-node" cx="910" cy="390" r="5"/>
        <circle class="maze-node" cx="1180" cy="400" r="5"/>
      </g>
    </svg>`;
  stage.insertBefore(architecture, stage.firstChild);

  /* One persistent map makes the maze explorable without hiding normal navigation. */
  const nav = document.createElement("div");
  nav.className = "nd-maze-nav";
  nav.innerHTML = `
    <button class="nd-maze-toggle" type="button" aria-expanded="false" aria-controls="nd-maze-panel">
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1">
        <path d="M2 2h4v4H2zM10 2h4v4h-4zM2 10h4v4H2zM10 10h4v4h-4z"/>
        <path d="M6 4h4M4 6v4M12 6v4M6 12h4"/>
      </svg>
      <span>MAP</span><span class="nd-maze-toggle-count">07</span>
    </button>`;
  const status = $(".header-status", header);
  if (status) status.insertAdjacentElement("afterend", nav);
  else header.append(nav);

  const panel = document.createElement("nav");
  panel.className = "nd-maze-panel";
  panel.id = "nd-maze-panel";
  panel.setAttribute("aria-label", "Explore the NextDev maze");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="nd-maze-panel-head"><span>N/D — ROUTE DIRECTORY</span><strong>Choose a world.</strong></div>
    <div class="nd-maze-links">
      <a href="#flightdeck" data-maze-section="flightdeck"><span>00</span> Discover</a>
      <a href="#work" data-maze-section="work"><span>01</span> Projects</a>
      <a href="#about" data-maze-section="about"><span>02</span> The maker</a>
      <a href="#academy" data-maze-section="academy"><span>03</span> Learn</a>
      <a href="#lab" data-maze-section="lab"><span>04</span> The lab</a>
      <a href="nexus.html"><span>05</span> NEXUS ↗</a>
      <a href="NOS.html"><span>06</span> ULTRON ↗</a>
    </div>
    <div class="nd-maze-panel-foot"><span>AMBIENT / OPT-IN</span><button class="nd-maze-audio" type="button" aria-pressed="false">SOUND OFF</button></div>`;
  document.body.append(panel);

  const readout = document.createElement("div");
  readout.className = "nd-maze-scene-readout";
  readout.setAttribute("aria-hidden", "true");
  readout.innerHTML = '<i></i><strong>00</strong><span>DISCOVER</span><b class="nd-maze-readout-fill"></b>';
  document.body.append(readout);

  const toggle = $(".nd-maze-toggle", nav);
  const audioButton = $(".nd-maze-audio", panel);
  const mapLinks = Array.from($$(".nd-maze-links a", panel));
  function setPanel(open) {
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", String(!open));
    if (open) $(".nd-maze-links a", panel)?.focus({ preventScroll: true });
  }
  toggle.addEventListener("click", () => setPanel(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setPanel(false);
      toggle.focus({ preventScroll: true });
    }
  });
  document.addEventListener("pointerdown", event => {
    if (toggle.getAttribute("aria-expanded") === "true" && !panel.contains(event.target) && !nav.contains(event.target)) {
      setPanel(false);
    }
  });
  mapLinks.forEach(link => link.addEventListener("click", () => setPanel(false)));

  /* Active location is derived from actual section visibility. */
  const sections = [
    ["flightdeck", "DISCOVER"],
    ["work", "PROJECTS"],
    ["about", "THE MAKER"],
    ["academy", "LEARN"],
    ["lab", "THE LAB"]
  ].map(([id, label], index) => ({ node: document.getElementById(id), id, label, number: String(index).padStart(2, "0") }))
    .filter(item => item.node);
  function activate(item) {
    const number = $(".nd-maze-scene-readout strong", readout);
    const label = $(".nd-maze-scene-readout span", readout);
    if (number) number.textContent = item.number;
    if (label) label.textContent = item.label;
    mapLinks.forEach(link => {
      if (link.dataset.mazeSection === item.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const item = sections.find(section => section.node === visible[0].target);
      if (item) activate(item);
    }, { rootMargin: "-32% 0px -42% 0px", threshold: [0.05, 0.2, 0.45, 0.7] });
    sections.forEach(item => observer.observe(item.node));
  }
  if (sections[0]) activate(sections[0]);

  /* Scroll-guided architectural depth; no scroll hijacking or competing transforms. */
  let queued = false;
  function paintMaze() {
    const rect = stage.getBoundingClientRect();
    const range = Math.max(1, stage.offsetHeight - window.innerHeight);
    const progress = reduce ? 0 : Math.max(0, Math.min(1, -rect.top / range));
    architecture.style.setProperty("--nd-maze-p", progress.toFixed(4));
    readout.style.setProperty("--nd-page-progress", String(Math.max(0, Math.min(1,
      window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight)
    ))));
    queued = false;
  }
  function requestPaint() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paintMaze);
  }
  window.addEventListener("scroll", requestPaint, { passive: true });
  window.addEventListener("resize", requestPaint, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) requestPaint(); });
  paintMaze();

  /* Ambient bed is synthesised locally and only after explicit opt-in. */
  let audioContext = null;
  let audioNodes = null;
  let soundOn = false;
  function startAmbient() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      audioButton.textContent = "AUDIO UNAVAILABLE";
      audioButton.disabled = true;
      return;
    }
    try {
      audioContext = audioContext || new AudioContextClass();
      if (audioContext.state === "suspended") audioContext.resume();
      const master = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      const low = audioContext.createOscillator();
      const high = audioContext.createOscillator();
      const lowGain = audioContext.createGain();
      const highGain = audioContext.createGain();
      const lfo = audioContext.createOscillator();
      const lfoGain = audioContext.createGain();
      filter.type = "lowpass";
      filter.frequency.value = 310;
      master.gain.value = 0.0001;
      low.type = "sine"; low.frequency.value = 55;
      high.type = "sine"; high.frequency.value = 82.41;
      lowGain.gain.value = 0.56;
      highGain.gain.value = 0.22;
      lfo.type = "sine"; lfo.frequency.value = 0.075;
      lfoGain.gain.value = 0.003;
      low.connect(lowGain); high.connect(highGain);
      lowGain.connect(filter); highGain.connect(filter);
      filter.connect(master); master.connect(audioContext.destination);
      lfo.connect(lfoGain); lfoGain.connect(master.gain);
      low.start(); high.start(); lfo.start();
      master.gain.setTargetAtTime(0.012, audioContext.currentTime, 1.2);
      audioNodes = { master, low, high, lfo };
      soundOn = true;
      audioButton.textContent = "SOUND ON";
      audioButton.setAttribute("aria-pressed", "true");
    } catch (_) {
      audioButton.textContent = "AUDIO UNAVAILABLE";
      audioButton.disabled = true;
    }
  }
  function stopAmbient() {
    if (!audioContext || !audioNodes) return;
    const nodes = audioNodes;
    audioNodes = null;
    soundOn = false;
    nodes.master.gain.setTargetAtTime(0.0001, audioContext.currentTime, 0.18);
    window.setTimeout(() => {
      try { nodes.low.stop(); nodes.high.stop(); nodes.lfo.stop(); } catch (_) {}
      try { nodes.master.disconnect(); } catch (_) {}
    }, 900);
    audioButton.textContent = "SOUND OFF";
    audioButton.setAttribute("aria-pressed", "false");
  }
  audioButton.addEventListener("click", () => {
    if (soundOn) stopAmbient();
    else startAmbient();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && soundOn) stopAmbient();
  });
  window.addEventListener("pagehide", stopAmbient, { once: true });
})();