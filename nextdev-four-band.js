/* NEXTDEV / FOUR-BAND SCROLL ENGINE — scroll-scrubbed, no autoplay, no image/GIF assets */
(() => {
  "use strict";
  if (window.__NEXTDEV_FOUR_BAND__) return;
  window.__NEXTDEV_FOUR_BAND__ = true;

  const $ = (s, p=document) => p.querySelector(s);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const main = $("main");
  const hero = $(".hero");
  const about = $(".founder");
  const projects = $(".projects");
  if (!main || !hero || !about || !projects) return;

  // Restore the native system pointer. The previous custom crosshair is removed.
  document.querySelectorAll(".nd-cursor").forEach(node => node.remove());

  // Preserve the full editorial sequence inside one scroll-scrubbed composition.
  const shell = document.createElement("div");
  shell.className = "nd-four-band-shell";
  main.insertBefore(shell, hero);
  const marquee = $(".marquee", main);
  const intro = $(".intro", main);
  shell.append(hero);
  if (marquee) shell.append(marquee);
  if (intro) shell.append(intro);
  shell.append(about, projects);

  const speed = document.createElement("section");
  speed.className = "nd-f1-band";
  speed.id = "f1-speed";
  speed.setAttribute("aria-labelledby", "ndF1Title");
  speed.innerHTML = `
    <div class="nd-f1-head">
      <div><span class="nd-f1-kicker">04 / PERFORMANCE STUDY — AERO LAB</span>
      <h2 class="nd-f1-title" id="ndF1Title">A study in<br><em>downforce.</em></h2></div>
      <p class="nd-f1-meaning">A Formula-style machine. One precise line. Scroll to drive it forward; scroll back to trace the route in reverse.</p>
    </div>
    <div class="nd-f1-stage">
      <svg class="nd-f1-svg" viewBox="0 0 1200 270" role="img" aria-label="Top-down Formula One car moving from right to left with a NEXTDEV binary trail">
        <defs>
          <clipPath id="ndBinaryReveal" clipPathUnits="userSpaceOnUse"><rect id="ndBinaryRevealRect" x="0" y="0" width="0" height="270"/></clipPath>
          <linearGradient id="ndCarBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6e91ff"/><stop offset=".48" stop-color="#2457df"/><stop offset="1" stop-color="#15368f"/></linearGradient>
        </defs>
        <g clip-path="url(#ndBinaryReveal)">
          <text class="nd-f1-binary" x="0" y="54">01001110 01000101 01011000 01010100 01000100 01000101 01010110</text>
          <text class="nd-f1-binary faint" x="80" y="78">01000101 01001110 01000111 01001001 01001110 01000101 01000101 01010010</text>
          <text class="nd-f1-binary" x="0" y="202">01010100 01001111 00100000 01000010 01010101 01001001 01001100 01000100</text>
          <text class="nd-f1-binary faint" x="140" y="226">01000100 01001001 01000110 01000110 01000101 01010010 01000101 01001110 01010100</text>
          <path class="nd-f1-speedline" d="M0 132 H1190 M1178 123 L1190 132 L1178 141"/>
          <path class="nd-f1-speedline" d="M0 112 H1190 M0 152 H1190" opacity=".2"/>
        </g>
        <g class="nd-f1-car" id="ndF1Car">
          <!-- Top-down silhouette: nose points LEFT; front wing, wheels, sidepods and rear wing. -->
          <g stroke="#111318" stroke-width="3" stroke-linejoin="round">
            <path d="M12 116 L55 103 L74 108 L76 162 L55 167 L12 154 Z" fill="#111318"/>
            <path d="M17 112 L67 104 L67 116 L17 122 Z M17 148 L67 154 L67 166 L17 158 Z" fill="#2457df" stroke="#2457df"/>
            <path d="M70 119 Q103 91 158 96 L318 108 Q356 113 388 121 L388 149 Q356 157 318 162 L158 174 Q103 179 70 151 Z" fill="url(#ndCarBlue)"/>
            <path d="M106 119 Q145 101 190 108 L300 118 L300 152 L190 162 Q145 169 106 151 Z" fill="#111318"/>
            <path d="M145 123 Q178 111 219 119 L270 126 L270 144 L219 151 Q178 159 145 147 Z" fill="#2457df" stroke="#8da5ff" stroke-width="2"/>
            <path d="M285 111 L345 105 L365 118 L365 152 L345 165 L285 159 Z" fill="#111318"/>
            <path d="M302 116 L352 114 L352 156 L302 154 Z" fill="#2457df" stroke="#2457df"/>
            <path d="M375 102 L420 92 L420 112 L390 125 L390 145 L420 158 L420 178 L375 168 L360 151 L360 119 Z" fill="#111318"/>
            <path d="M382 105 L420 96 L420 108 L390 125 L390 145 L420 162 L420 174 L382 165 Z" fill="#2457df" stroke="#2457df"/>
            <path d="M91 126 L109 126 L109 144 L91 144 Z" fill="#dfe5f2" stroke="none"/>
            <path d="M275 127 L300 127 L300 143 L275 143 Z" fill="#dfe5f2" stroke="none"/>
            <!-- Front tyres -->
            <rect x="65" y="75" width="68" height="28" rx="9" fill="#111318"/>
            <rect x="65" y="166" width="68" height="28" rx="9" fill="#111318"/>
            <!-- Rear tyres -->
            <rect x="333" y="67" width="75" height="31" rx="9" fill="#111318"/>
            <rect x="333" y="171" width="75" height="31" rx="9" fill="#111318"/>
            <!-- Front wing endplates -->
            <path d="M4 105 L62 96 L62 106 L9 118 Z M4 165 L62 174 L62 164 L9 152 Z" fill="#2457df" stroke="#2457df"/>
          </g>
          <path d="M82 135 H368" stroke="#f5f4ef" stroke-width="2" opacity=".75" stroke-dasharray="9 8"/>
          <path d="M18 135 H57" stroke="#f5f4ef" stroke-width="3" stroke-linecap="round"/>
          <circle cx="33" cy="135" r="4" fill="#f5f4ef"/>
        </g>
      </svg>
    </div>
    <div class="nd-f1-footer"><span>SCROLL TO DRIVE / REVERSE TO RETURN</span><span>AERO / 001 — N/D</span><span>NO AUTOPLAY / 100% SCROLL CONTROL</span></div>
  `;
  shell.appendChild(speed);

  // Four primary destinations sit above the preserved seven-project experiment reel.
  const projectHeading = $(".projects-heading", projects);
  const featureWrap = document.createElement("div");
  featureWrap.className = "nd-feature-projects";
  featureWrap.innerHTML = `
    <div class="nd-feature-controls">
      <button type="button" data-feature-prev aria-label="Previous featured projects">←</button>
      <button type="button" data-feature-next aria-label="Next featured projects">→</button>
    </div>
    <div class="nd-feature-project-track" data-feature-track>
      <a class="nd-feature-card" href="nexus.html"><small>01 / INTERACTIVE WORLD</small><span class="nd-feature-glyph">N/X</span><div class="nd-feature-bottom"><h3>NEXUS</h3><span>EXPLORE ↗</span></div></a>
      <a class="nd-feature-card" href="NOS.html"><small>02 / SYSTEMS & SOFTWARE</small><span class="nd-feature-glyph">U.</span><div class="nd-feature-bottom"><h3>ULTRON</h3><span>EXPLORE ↗</span></div></a>
      <a class="nd-feature-card" href="courses.html"><small>03 / LEARNING</small><span class="nd-feature-glyph">C/</span><div class="nd-feature-bottom"><h3>COURSES</h3><span>EXPLORE ↗</span></div></a>
      <a class="nd-feature-card" href="liveclasses.html"><small>04 / LIVE LEARNING</small><span class="nd-feature-glyph">L.</span><div class="nd-feature-bottom"><h3>LIVE CLASSES</h3><span>EXPLORE ↗</span></div></a>
    </div>
  `;
  if (projectHeading) projectHeading.after(featureWrap);
  const moreLabel = document.createElement("p");
  moreLabel.className = "nd-more-builds";
  moreLabel.textContent = "MORE EXPERIMENTS / THE ORIGINAL NEXTDEV BUILDS";
  const originalRail = $(".project-rail-wrap", projects);
  if (originalRail) originalRail.before(moreLabel);
  const featureTrack = $("[data-feature-track]", featureWrap);
  let featureOffset = 0;
  const featureStep = () => {
    const card = $(".nd-feature-card", featureTrack);
    return card ? card.getBoundingClientRect().width + 16 : 260;
  };
  const featureMax = () => Math.max(0, featureTrack.scrollWidth - featureWrap.clientWidth);
  $("[data-feature-prev]", featureWrap).addEventListener("click", () => {
    featureOffset = clamp(featureOffset - featureStep(), 0, featureMax());
    featureTrack.style.transform = "translate3d(" + (-featureOffset) + "px,0,0)";
  });
  $("[data-feature-next]", featureWrap).addEventListener("click", () => {
    featureOffset = clamp(featureOffset + featureStep(), 0, featureMax());
    featureTrack.style.transform = "translate3d(" + (-featureOffset) + "px,0,0)";
  });

  // The marquee and Discover section stay in their original narrative position.

  const car = $("#ndF1Car", speed);
  const revealRect = $("#ndBinaryRevealRect", speed);
  const stage = $(".nd-f1-stage", speed);
  const heroFrame = $(".hero-frame", hero);
  const heroStamp = $(".hero-stamp", hero);
  const founderImage = $(".founder-image-wrap img", about);
  let flight = null;
  let flightStart = null;
  let flightEnd = null;
  let current = { portrait: 0, car: 0, projects: 0 };
  let target = { portrait: 0, car: 0, projects: 0 };
  let raf = 0, last = 0;

  if (heroFrame && founderImage && !reduce) {
    flight = document.createElement("img");
    flight.className = "nd-portrait-flight";
    flight.src = heroFrame.querySelector("img")?.currentSrc || heroFrame.querySelector("img")?.src || "";
    flight.alt = "";
    flight.setAttribute("aria-hidden", "true");
    document.body.appendChild(flight);
    founderImage.style.opacity = "0";
  }

  const clamp = (n, a=0, b=1) => Math.max(a, Math.min(b, n));
  const documentTop = element => element.getBoundingClientRect().top + window.scrollY;
  const smooth = p => p*p*(3-2*p);
  function measurePortrait() {
    if (!flight || !heroFrame || !founderImage) return;
    const a = heroFrame.getBoundingClientRect();
    const b = (founderImage.closest(".nd-portrait-clip") || founderImage).getBoundingClientRect();
    flightStart = { x:a.left, y:a.top + window.scrollY, w:a.width, h:a.height };
    flightEnd = { x:b.left, y:b.top + window.scrollY, w:b.width, h:b.height };
  }
  function readScroll() {
    const y = window.scrollY, vh = window.innerHeight;
    const pStart = documentTop(hero) + hero.offsetHeight * .42;
    const pEnd = documentTop(about) + about.offsetHeight * .52;
    target.portrait = smooth(clamp((y - pStart) / Math.max(1,pEnd-pStart)));
    const speedTop = documentTop(speed);
    const start = speedTop - vh * .72;
    const end = speedTop + speed.offsetHeight * .72;
    target.car = smooth(clamp((y - start) / Math.max(1,end-start)));
    const projectTop = documentTop(projects);
    const projectStart = projectTop - vh * .65;
    const projectEnd = projectTop + projects.offsetHeight * .65;
    target.projects = smooth(clamp((y - projectStart) / Math.max(1,projectEnd-projectStart)));
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function paint() {
    if (flight && flightStart && flightEnd) {
      const p = current.portrait;
      const x = flightStart.x + (flightEnd.x-flightStart.x)*p;
      const y = flightStart.y + (flightEnd.y-flightStart.y)*p - Math.sin(Math.PI*p)*46 - window.scrollY;
      const sx = flightEnd.w / Math.max(1,flightStart.w);
      const sy = flightEnd.h / Math.max(1,flightStart.h);
      flight.style.width = flightStart.w + "px";
      flight.style.height = flightStart.h + "px";
      flight.style.transform = "translate3d("+x.toFixed(2)+"px,"+y.toFixed(2)+"px,0) scale("+(1+(sx-1)*p).toFixed(4)+","+(1+(sy-1)*p).toFixed(4)+")";
      flight.style.opacity = String(p > .985 ? 0 : clamp(p*7,0,1));
      heroFrame.style.opacity = String(1-clamp(p*5,0,1));
      if (heroStamp) heroStamp.style.opacity = String(1-clamp(p*5,0,1));
      founderImage.style.opacity = String(clamp((p-.94)/.06,0,1));
    }
    // Car translation is a pure function of scroll progress, with a short time-based scrub.
    const x = 760 - current.car * 720;
    if (car) car.setAttribute("transform","translate("+x.toFixed(2)+" 0)");
    if (stage) {
      stage.style.setProperty("--nd-f1-zoom", (1 + current.car * .18).toFixed(3));
      stage.style.setProperty("--nd-f1-roll", (current.car * -1.2).toFixed(2) + "deg");
    }
    const tail = x + 420;
    const width = clamp(1200-tail,0,1200);
    const autoTravel = featureMax() * current.projects;
    const combinedTravel = clamp(autoTravel + featureOffset, 0, featureMax());
    if (featureTrack) featureTrack.style.transform = "translate3d(" + (-combinedTravel).toFixed(2) + "px,0,0)";
    if (revealRect) { revealRect.setAttribute("x",String(tail)); revealRect.setAttribute("width",String(width)); }
  }
  function tick(now) {
    raf = 0;
    const dt = Math.min(64, last ? now-last : 16.67);
    last = now;
    const alpha = reduce ? 1 : 1-Math.exp(-dt/220);
    current.portrait += (target.portrait-current.portrait)*alpha;
    current.car += (target.car-current.car)*alpha;
    current.projects += (target.projects-current.projects)*alpha;
    if (Math.abs(target.portrait-current.portrait)<.0005) current.portrait=target.portrait;
    if (Math.abs(target.car-current.car)<.0005) current.car=target.car;
    if (Math.abs(target.projects-current.projects)<.0005) current.projects=target.projects;
    paint();
    if (Math.abs(target.portrait-current.portrait)>.0005 || Math.abs(target.car-current.car)>.0005 || Math.abs(target.projects-current.projects)>.0005) raf=requestAnimationFrame(tick);
  }
  function refresh() { measurePortrait(); readScroll(); }
  if (reduce) {
    if (flight) flight.remove();
    if (founderImage) founderImage.style.opacity = "1";
    if (car) car.setAttribute("transform","translate(400 0)");
    if (revealRect) { revealRect.setAttribute("x","0"); revealRect.setAttribute("width","1200"); }
  } else {
    window.addEventListener("scroll", readScroll, { passive:true });
    window.addEventListener("resize", refresh, { passive:true });
    window.addEventListener("load", refresh, { once:true });
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(refresh);
      [hero,about,speed,stage].forEach(node=>observer.observe(node));
    }
    refresh();
  }
  // Native pointer remains visible; buttons and links retain their hand cursor.
})();
