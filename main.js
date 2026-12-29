// NextDev front-end controller — lightweight, deterministic and dependency-free.
window.NEXTDEV_AI_API_URL = "https://nextdev-ai-api.jainkshitiz310312.workers.dev/api/chat";
document.documentElement.classList.add("js");

(() => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    const closeMenu = () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Active section navigation.
  const sectionLinks = [...document.querySelectorAll('#mainNav a[href^="#"]')];
  const navTargets = sectionLinks
    .map(link => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter(item => item.section);

  if ("IntersectionObserver" in window && navTargets.length) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navTargets.forEach(({ link, section }) => {
          if (section === entry.target) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });
    navTargets.forEach(({ section }) => activeObserver.observe(section));
  }

  // Page reading progress, updated once per animation frame.
  const progress = document.getElementById("scrollProgress");
  let progressQueued = false;

  const updateProgress = () => {
    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const value = maxScroll > 0
        ? Math.min(100, Math.max(0, window.scrollY / maxScroll * 100))
        : 0;
      progress.style.width = value + "%";
      progress.parentElement?.setAttribute("aria-valuenow", String(Math.round(value)));
    }
    progressQueued = false;
  };

  window.addEventListener("scroll", () => {
    if (progressQueued) return;
    progressQueued = true;
    requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();

  // Single reveal engine. No competing scroll transforms or parallax scripts.
  const revealItems = [
    ...document.querySelectorAll(".reveal"),
    ...document.querySelectorAll(".project-slide, .lab-row, .principle")
  ];

  revealItems.forEach(item => {
    if (item.matches(".project-slide, .lab-row, .principle")) {
      item.classList.add("motion-item");
      const siblings = [...item.parentElement.children].filter(child =>
        child.matches(".project-slide, .lab-row, .principle")
      );
      item.style.setProperty("--motion-delay", (siblings.indexOf(item) % 5) * 100 + "ms");
    }
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    revealItems.forEach(item => revealObserver.observe(item));
    reducedMotion.addEventListener?.("change", event => {
      if (event.matches) {
        revealItems.forEach(item => item.classList.add("visible"));
        revealObserver.disconnect();
      }
    });
  }

  // Horizontal project rail: touch, trackpad, keyboard and next button.
  const rail = document.getElementById("projectRail");
  const railProgress = document.getElementById("railProgress");
  const railCount = document.getElementById("railCount");
  const railNext = document.getElementById("railNext");

  if (rail) {
    const slides = [...rail.querySelectorAll(".project-slide")];

    const updateRail = () => {
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      const percent = maxScroll > 0 ? rail.scrollLeft / maxScroll * 100 : 100;
      if (railProgress) railProgress.style.width = percent + "%";

      if (railCount && slides.length) {
        const marker = rail.scrollLeft + rail.clientWidth * 0.28;
        let current = 0;
        slides.forEach((slide, index) => {
          if (slide.offsetLeft <= marker) current = index;
        });
        railCount.textContent =
          String(current + 1).padStart(2, "0") + " / " +
          String(slides.length).padStart(2, "0");
      }
    };

    rail.addEventListener("scroll", updateRail, { passive: true });
    window.addEventListener("resize", updateRail, { passive: true });

    rail.addEventListener("keydown", event => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const slide = slides[0];
      if (slide) {
        rail.scrollBy({
          left: direction * (slide.getBoundingClientRect().width + 18),
          behavior: reducedMotion.matches ? "auto" : "smooth"
        });
      }
    });

    railNext?.addEventListener("click", () => {
      const slide = slides[0];
      if (slide) {
        rail.scrollBy({
          left: slide.getBoundingClientRect().width + 18,
          behavior: reducedMotion.matches ? "auto" : "smooth"
        });
      }
    });

    updateRail();
  }
})();
