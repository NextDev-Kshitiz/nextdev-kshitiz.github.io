/* NEXTDEV / AWARDS MOTION ENGINE — vanilla, dependency-free */
(() => {
  "use strict";
  if (window.__NEXTDEV_AWARDS_MOTION__) return;
  window.__NEXTDEV_AWARDS_MOTION__ = true;

  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const rafThrottle = callback => {
    let queued = false;
    return () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { callback(); queued = false; });
    };
  };

  /* Preloader: real resource milestones, with a short failsafe and skip control. */
  const preloader = $(".nd-preloader");
  const heroHeadline = $(".hero-headline");
  let bootClosed = false;
  const setBootProgress = value => {
    const safe = Math.max(0, Math.min(100, Math.round(value)));
    const text = $("[data-boot-percent]", preloader);
    const fill = $(".nd-boot-fill", preloader);
    const track = $(".nd-boot-track", preloader);
    if (text) text.textContent = String(safe).padStart(2, "0") + "%";
    if (fill) fill.style.transform = "scaleX(" + (safe / 100) + ")";
    if (track) track.setAttribute("aria-valuenow", String(safe));
  };
  const closeBoot = (skipped = false) => {
    if (!preloader || bootClosed) return;
    bootClosed = true;
    if (skipped) {
      try { sessionStorage.setItem("nextdev-intro-seen", "1"); } catch (_) {}
      preloader.classList.add("nd-boot-instant");
    }
    preloader.classList.add("is-done");
    preloader.setAttribute("aria-hidden", "true");
    preloader.inert = true;
    if (heroHeadline) heroHeadline.classList.add("nd-headline-visible");
  };
  if (preloader) {
    const skip = $("[data-boot-skip]", preloader);
    const alreadySeen = (() => { try { return sessionStorage.getItem("nextdev-intro-seen") === "1"; } catch (_) { return false; } })();
    if (reduce || alreadySeen) {
      preloader.classList.add("nd-boot-instant", "is-done");
      preloader.setAttribute("aria-hidden", "true");
      preloader.inert = true;
      if (heroHeadline) heroHeadline.classList.add("nd-headline-visible");
    } else {
      preloader.classList.add("nd-boot-revealed");
      const criticalImages = Array.from(document.images).filter(img => img.loading !== "lazy");
      let imageDone = criticalImages.filter(img => img.complete).length;
      let fontsDone = !document.fonts || document.fonts.status === "loaded";
      let windowDone = document.readyState === "complete";
      const update = () => {
        const imageRatio = criticalImages.length ? imageDone / criticalImages.length : 1;
        const value = 8 + imageRatio * 52 + (fontsDone ? 24 : 0) + (windowDone ? 16 : 0);
        setBootProgress(value);
        const status = $("[data-boot-status]", preloader);
        if (status) status.textContent = value >= 100 ? "SYSTEM READY" : "LOADING CORE RESOURCES";
        if (value >= 100) window.setTimeout(() => closeBoot(false), 90);
      };
      criticalImages.forEach(img => {
        if (img.complete) return;
        const finish = () => { imageDone++; update(); };
        img.addEventListener("load", finish, { once: true });
        img.addEventListener("error", finish, { once: true });
      });
      if (document.fonts && !fontsDone) document.fonts.ready.then(() => { fontsDone = true; update(); });
      if (!windowDone) window.addEventListener("load", () => { windowDone = true; update(); }, { once: true });
      setBootProgress(8);
      update();
      if (skip) skip.addEventListener("click", () => closeBoot(true));
      window.setTimeout(() => {
        if (!bootClosed) {
          const status = $("[data-boot-status]", preloader);
          if (status) status.textContent = "CONTINUING — SLOW ASSETS SKIPPED";
          setBootProgress(96);
          closeBoot(false);
        }
      }, 950);
    }
  } else if (heroHeadline) {
    heroHeadline.classList.add("nd-headline-visible");
  }

  /* Mask every h1/h2 line without flattening emphasis or changing any copy. */
  const makeLineMask = heading => {
    if (heading.classList.contains("hero-headline") || heading.dataset.ndMasked === "true") return;
    heading.dataset.ndMasked = "true";
    const groups = [];
    let group = [];
    Array.from(heading.childNodes).forEach(node => {
      if (node.nodeType === 1 && node.tagName === "BR") {
        groups.push(group); group = [];
      } else group.push(node);
    });
    groups.push(group);
    if (!groups.length) return;
    const fragment = document.createDocumentFragment();
    groups.forEach((nodes, index) => {
      if (!nodes.length) return;
      const mask = document.createElement("span");
      mask.className = "nd-title-mask";
      const line = document.createElement("span");
      line.className = "nd-title-line";
      line.style.setProperty("--nd-line-delay", (index * 65) + "ms");
      nodes.forEach(node => line.appendChild(node));
      mask.appendChild(line);
      fragment.appendChild(mask);
    });
    heading.replaceChildren(fragment);
  };
  $$("h1,h2").forEach(makeLineMask);

  /* One observer owns all heading entrances and the six-part section index. */
  const sectionIds = ["discover", "founder", "projects", "lab", "approach", "connect"];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const counter = $(".hero-bottom span:last-child");
  if (counter) counter.dataset.sectionCounter = "true";
  const setCounter = index => {
    if (counter) counter.textContent = String(index + 1).padStart(2, "0") + " — 06";
  };
  if (reduce || !("IntersectionObserver" in window)) {
    $$(".nd-title-mask").forEach(mask => mask.classList.add("is-visible"));
    if (heroHeadline) heroHeadline.classList.add("nd-headline-visible");
    setCounter(0);
  } else {
    const headingObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          headingObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    $$(".nd-title-mask").forEach(mask => headingObserver.observe(mask));
    const sectionObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const index = sections.indexOf(visible[0].target);
      if (index >= 0) setCounter(index);
    }, { threshold: [0.15, 0.3, 0.5, 0.7], rootMargin: "-18% 0px -48% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  /* Oversized N/D and portrait parallax share one scroll read. */
  const hero = $(".hero");
  let backgroundMark = null;
  if (hero) {
    backgroundMark = document.createElement("div");
    backgroundMark.className = "nd-background-mark";
    backgroundMark.setAttribute("aria-hidden", "true");
    backgroundMark.textContent = "N / D";
    hero.insertBefore(backgroundMark, hero.firstChild);
  }
  $$(".founder-image-wrap img").forEach(img => {
    if (img.parentElement.classList.contains("nd-portrait-clip")) return;
    const clip = document.createElement("span");
    clip.className = "nd-portrait-clip";
    img.parentElement.insertBefore(clip, img);
    clip.appendChild(img);
  });
  const founderImages = $$(".founder-image-wrap img,.hero-frame img");
  const parallaxNodes = $$("[data-parallax]");
  const updateParallax = () => {
    if (reduce) return;
    if (backgroundMark && hero) {
      const rect = hero.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height) - .5));
      backgroundMark.style.transform = "translate3d(0," + (-p * 24).toFixed(2) + "px,0)";
    }
    founderImages.forEach(founderImage => {
      const frame = founderImage.parentElement.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight - frame.top) / (window.innerHeight + frame.height)));
      const scale = 1.06 - p * .06;
      founderImage.style.transform = "scale(" + scale.toFixed(4) + ")";
    });
    parallaxNodes.forEach(node => {
      const rect = node.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height) - .5));
      const amount = Number(node.dataset.parallax || .08) * 300;
      node.style.transform = "translate3d(0," + (-p * amount).toFixed(2) + "px,0)";
    });
  };
  const queueParallax = rafThrottle(updateParallax);
  window.addEventListener("scroll", queueParallax, { passive: true });
  window.addEventListener("resize", queueParallax, { passive: true });
  updateParallax();

  /* Lab reel: pointer drag, wheel mapping, velocity skew, live counter. */
  const rail = $("#projectRail");
  if (rail) {
    const cards = $$(".project-slide", rail);
    const count = $("#railCount");
    const progress = $("#railProgress");
    const next = $("#railNext");
    let dragging = false, startX = 0, startScroll = 0, lastX = 0, lastTime = 0, velocity = 0;
    let skewFrame = 0;
    const sync = () => {
      const max = Math.max(1, rail.scrollWidth - rail.clientWidth);
      const p = Math.max(0, Math.min(1, rail.scrollLeft / max));
      if (progress) progress.style.transform = "scaleX(" + p.toFixed(4) + ")";
      const center = rail.scrollLeft + rail.clientWidth * .5;
      let nearest = 0, distance = Infinity;
      cards.forEach((card, i) => {
        const d = Math.abs(card.offsetLeft + card.offsetWidth * .5 - center);
        if (d < distance) { nearest = i; distance = d; }
      });
      if (count) count.textContent = String(nearest + 1).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0") + " →";
      if (next) next.disabled = p >= .995;
    };
    const setSkew = value => {
      const skew = Math.max(-1.5, Math.min(1.5, value));
      cards.forEach(card => card.style.setProperty("--nd-velocity-skew", skew.toFixed(2) + "deg"));
      if (skewFrame) cancelAnimationFrame(skewFrame);
      skewFrame = requestAnimationFrame(() => {
        cards.forEach(card => card.style.setProperty("--nd-velocity-skew", "0deg"));
        skewFrame = 0;
      });
    };
    rail.addEventListener("scroll", sync, { passive: true });
    rail.addEventListener("wheel", event => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX) && rail.scrollWidth > rail.clientWidth + 4) {
        event.preventDefault();
        rail.scrollLeft += event.deltaY;
        setSkew(Math.sign(event.deltaY) * Math.min(1.5, Math.abs(event.deltaY) / 70));
      }
    }, { passive: false });
    rail.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      dragging = true; startX = event.clientX; lastX = event.clientX;
      startScroll = rail.scrollLeft; lastTime = performance.now();
      velocity = 0; rail.classList.add("is-dragging");
      rail.setPointerCapture(event.pointerId);
    });
    rail.addEventListener("pointermove", event => {
      if (!dragging) return;
      const now = performance.now();
      const dx = event.clientX - startX;
      const dt = Math.max(1, now - lastTime);
      velocity = (event.clientX - lastX) / dt;
      rail.scrollLeft = startScroll - dx;
      setSkew(-velocity * 1.5);
      lastX = event.clientX; lastTime = now;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false; rail.classList.remove("is-dragging");
      setSkew(0); sync();
    };
    rail.addEventListener("pointerup", endDrag);
    rail.addEventListener("pointercancel", endDrag);
    rail.addEventListener("lostpointercapture", endDrag);
    window.addEventListener("resize", sync, { passive: true });
    sync();
  }

  /* Keep the widget deterministic; add a smoothly gliding index marker. */
  const playground = $("#codePlayground");
  if (playground) {
    const blockBox = $("#playBlocks", playground);
    const blocks = $$(".playground-block", playground);
    if (blockBox && blocks.length) {
      const marker = document.createElement("span");
      marker.className = "nd-play-pointer";
      marker.setAttribute("aria-hidden", "true");
      blockBox.appendChild(marker);
      const updatePointer = () => {
        const active = blocks.findIndex(block => block.classList.contains("is-active"));
        const target = active < 0 ? 0 : active;
        const block = blocks[target];
        marker.style.setProperty("--nd-pointer-x", (block.offsetLeft + block.offsetWidth / 2 - 11) + "px");
      };
      const observer = new MutationObserver(updatePointer);
      blocks.forEach(block => observer.observe(block, { attributes: true, attributeFilter: ["class"] }));
      const setActiveOffset = () => {
        const slot = blocks.length > 1 ? blocks[1].offsetLeft - blocks[0].offsetLeft : blocks[0].offsetWidth;
        blocks.forEach(block => {
          const shift = Number(block.dataset.shift || 0);
          block.style.setProperty("--nd-active-x", (shift * slot) + "px");
        });
      };
      const offsetObserver = new MutationObserver(setActiveOffset);
      blocks.forEach(block => offsetObserver.observe(block, { attributes: true, attributeFilter: ["data-shift"] }));
      window.addEventListener("resize", setActiveOffset, { passive: true });
      setActiveOffset();
      const tabs = $$("[data-play-mode]", playground);
      tabs.forEach(tab => tab.addEventListener("click", () => {
        marker.style.setProperty("--nd-pointer-x", "0px");
      }));
      updatePointer();
    }
  }

  /* Normalize the requested project eyebrow spacing without changing labels. */
  const eyebrowFixes = [
    ["SPIDEY—MEDIA", "SPIDEY—MEDIA / YOUR MEDIA. YOUR NETWORK."],
    ["ULTRON", "ULTRON / ENGINEERING"],
    ["NEXUS", "NEXUS / PLAY"],
    ["SPIDEY RAIN", "SPIDEY RAIN / DESKTOP"],
    ["SPIDEY GAME BAR", "SPIDEY GAME BAR / A QUICK CONTROL SURFACE"],
    ["SPIDEY PET", "SPIDEY PET / A COMPANION"]
  ];
  const projectMeta = [
    [".slide-media .media-art small", eyebrowFixes[0][1]],
    [".slide-ultron .ultron-art small", eyebrowFixes[1][1]],
    [".slide-nexus .nexus-art small", eyebrowFixes[2][1]],
    [".slide-rain .rain-art small", eyebrowFixes[3][1]],
    [".slide-gamebar .gamebar-art small", eyebrowFixes[4][1]],
    [".slide-pet .pet-art small", eyebrowFixes[5][1]]
  ];
  projectMeta.forEach(([selector, label]) => { const node = $(selector); if (node) node.textContent = label; });

  if (reduce) {
    $$(".nd-title-mask").forEach(mask => mask.classList.add("is-visible"));
    if (heroHeadline) heroHeadline.classList.add("nd-headline-visible");
    if (preloader) preloader.classList.add("is-done");
  }
})();