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

const progress = document.getElementById("scrollProgress");
let scrollQueued = false;
function updatePageProgress() {
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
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
  item.style.setProperty("--motion-delay", (siblings.indexOf(item) % 4) * 90 + "ms");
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
if (railNext && rail) {
  railNext.addEventListener("click", () => {
    const slide = rail.querySelector(".project-slide");
    if (slide) rail.scrollBy({ left: slide.getBoundingClientRect().width + 18, behavior: "smooth" });
  });
}

// Gentle decorative parallax only; normal page scrolling remains untouched.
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


// Enable the NextDev block-world visual theme on the homepage.
document.body.classList.add("nextdev-blockworld");
