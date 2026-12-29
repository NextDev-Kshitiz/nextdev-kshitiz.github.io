window.NEXTDEV_AI_API_URL = "https://nextdev-ai-api.jainkshitiz310312.workers.dev/api/chat";

document.documentElement.classList.add("js");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  }));
}


// Keep section navigation in sync without hijacking normal page scrolling.
const sectionLinks = [...document.querySelectorAll('#mainNav a[href^="#"]')];
const navTargets = sectionLinks
  .map(link => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(item => item.section);
if ("IntersectionObserver" in window && navTargets.length) {
  const activeSections = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navTargets.forEach(({ link, section }) => {
        const active = section === entry.target;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-22% 0px -62% 0px", threshold: 0 });
  navTargets.forEach(({ section }) => activeSections.observe(section));
}

const progress = document.getElementById("scrollProgress");
let scrollQueued = false;
function updatePageProgress() {
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0;
    progress.style.width = percent + "%";
    const meter = progress.parentElement;
    if (meter) meter.setAttribute("aria-valuenow", String(Math.round(percent)));
  }
  scrollQueued = false;
}
window.addEventListener("scroll", () => {
  if (!scrollQueued) {
    requestAnimationFrame(updatePageProgress);
    scrollQueued = true;
  }
}, { passive: true });
updatePageProgress();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Animate project cards, learning rows and principles as they enter the viewport.
const motionItems = document.querySelectorAll(".project-slide, .lab-row, .principle");
motionItems.forEach((item, index) => {
  item.classList.add("motion-item");
  const siblings = [...item.parentElement.children].filter(child =>
    child.matches(".project-slide, .lab-row, .principle")
  );
  item.style.setProperty("--motion-delay", (siblings.indexOf(item) % 4) * 100 + "ms");
});
if ("IntersectionObserver" in window) {
  const motionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -25px 0px" });
  motionItems.forEach(item => motionObserver.observe(item));
} else {
  motionItems.forEach(item => item.classList.add("visible"));
}

const rail = document.getElementById("projectRail");
const railProgress = document.getElementById("railProgress");
const railCount = document.getElementById("railCount");
const railNext = document.getElementById("railNext");

function updateRail() {
  if (!rail) return;
  const max = rail.scrollWidth - rail.clientWidth;
  const pct = max > 0 ? rail.scrollLeft / max * 100 : 100;
  if (railProgress) railProgress.style.width = pct + "%";
  if (railCount) {
    const slides = [...rail.querySelectorAll(".project-slide")];
    let current = 0;
    const marker = rail.scrollLeft + rail.clientWidth * 0.25;
    slides.forEach((slide, index) => { if (slide.offsetLeft <= marker) current = index; });
    railCount.textContent = String(current + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
  }
}
if (rail) {
  rail.addEventListener("scroll", updateRail, { passive: true });
  window.addEventListener("resize", updateRail);
  updateRail();
}
if (rail) {
  rail.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const slide = rail.querySelector(".project-slide");
    if (!slide) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    rail.scrollBy({ left: direction * (slide.getBoundingClientRect().width + 18), behavior: "smooth" });
  });
}

if (railNext && rail) {
  railNext.addEventListener("click", () => {
    const slide = rail.querySelector(".project-slide");
    if (slide) rail.scrollBy({ left: slide.getBoundingClientRect().width + 18, behavior: "smooth" });
  });
}

// Gentle decorative parallax only; normal page scrolling remains untouched.
// MODE-inspired scroll choreography: native scroll timelines where supported,
// lightweight IntersectionObserver fallback elsewhere.
const scrollMotionSelector = [
  ".hero-topline", ".hero-content .eyebrow", ".hero h1", ".world-hud",
  ".hero-lower > *", ".hero-bottom", ".marquee-track",
  ".scene-label", ".intro-layout > *", ".intro-bottom",
  ".founder-image-wrap", ".founder-copy > *",
  ".projects-heading > *", ".project-slide", ".rail-controls",
  ".lab-heading > *", ".lab-row > *", ".manifesto-overline",
  ".manifesto h2", ".manifesto-copy", ".principle",
  ".closing-mark", ".closing-content > *", ".footer-main > *", ".footer-bottom > *"
].join(",");
const scrollMotionItems = [...document.querySelectorAll(scrollMotionSelector)];
const scrollMotionParents = new Map();
scrollMotionItems.forEach(item => {
  item.classList.add("nd-scroll-item");
  const parent = item.parentElement;
  const index = scrollMotionParents.get(parent) || 0;
  item.style.setProperty("--nd-motion-delay", (index % 5) * 100 + "ms");
  scrollMotionParents.set(parent, index + 1);
});
const supportsViewMotion = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");
if (!supportsViewMotion && "IntersectionObserver" in window) {
  const scrollMotionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("nd-scroll-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  scrollMotionItems.forEach(item => scrollMotionObserver.observe(item));
} else if (!supportsViewMotion) {
  scrollMotionItems.forEach(item => item.classList.add("nd-scroll-visible"));
}

const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
let parallaxQueued = false;
function updateParallax() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    parallaxItems.forEach(item => {
      const speed = Number(item.dataset.parallax || 0.1);
      const rect = item.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
      item.style.transform = "translate3d(0," + (-offset).toFixed(1) + "px,0)";
    });
  }
  parallaxQueued = false;
}
window.addEventListener("scroll", () => {
  if (!parallaxQueued) {
    requestAnimationFrame(updateParallax);
    parallaxQueued = true;
  }
}, { passive: true });
window.addEventListener("resize", updateParallax);
updateParallax();
