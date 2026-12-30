/* NEXTDEV / FLIGHT DECK — accessible command menu and scene orientation */
(() => {
  "use strict";
  const toggle = document.getElementById("ndCommandToggle");
  const overlay = document.getElementById("ndCommand");
  const panel = overlay && overlay.querySelector(".nd-command-panel");
  if (!toggle || !overlay || !panel || window.__ND_FLIGHT_DECK__) return;
  window.__ND_FLIGHT_DECK__ = true;

  const closeButton = overlay.querySelector("[data-command-close]");
  const commandLinks = Array.from(overlay.querySelectorAll("[data-command-link]"));
  let previousFocus = null;

  function openCommand() {
    previousFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add("nd-command-open");
    toggle.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      overlay.classList.add("is-open");
      const firstLink = overlay.querySelector("[data-command-link]");
      if (firstLink) firstLink.focus();
      else panel.focus();
    });
  }

  function closeCommand(restoreFocus) {
    overlay.classList.remove("is-open");
    document.body.classList.remove("nd-command-open");
    toggle.setAttribute("aria-expanded", "false");
    window.setTimeout(() => { overlay.hidden = true; }, 230);
    if (restoreFocus !== false && previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  toggle.addEventListener("click", () => {
    if (toggle.getAttribute("aria-expanded") === "true") closeCommand();
    else openCommand();
  });
  closeButton.addEventListener("click", () => closeCommand());
  overlay.addEventListener("click", event => {
    if (event.target === overlay || event.target.hasAttribute("data-command-close")) closeCommand();
  });
  commandLinks.forEach(link => link.addEventListener("click", () => closeCommand(false)));

  document.addEventListener("keydown", event => {
    if (overlay.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeCommand();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(panel.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'))
      .filter(node => node.offsetParent !== null);
    if (!focusable.length) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const sceneMap = [
    ["home", "FLIGHT DECK"],
    ["discover", "ORIENTATION"],
    ["founder", "THE MAKER"],
    ["projects", "THE HANGAR"],
    ["lab", "THE LAB"],
    ["approach", "THE METHOD"],
    ["connect", "FINAL TRANSMISSION"]
  ];
  const indicator = document.querySelector(".nd-scene-indicator");
  if (!indicator) return;
  const indexNode = indicator.querySelector("[data-scene-index]");
  const labelNode = indicator.querySelector("[data-scene-label]");
  const progressNode = indicator.querySelector("[data-scene-progress]");
  const nextLink = indicator.querySelector("[data-scene-next]");
  const scenes = sceneMap.map(item => document.getElementById(item[0])).filter(Boolean);
  let activeIndex = 0;
  let scrollQueued = false;

  function updateScene() {
    scrollQueued = false;
    let bestIndex = 0;
    let bestDistance = Infinity;
    scenes.forEach((scene, index) => {
      const distance = Math.abs(scene.getBoundingClientRect().top - window.innerHeight * 0.28);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });
    if (bestIndex === activeIndex && labelNode.textContent) return;
    activeIndex = bestIndex;
    const sceneName = sceneMap.find(item => item[0] === scenes[activeIndex].id);
    indexNode.textContent = String(activeIndex + 1).padStart(2, "0");
    labelNode.textContent = sceneName ? sceneName[1] : "NEXTDEV";
    progressNode.style.width = (scenes.length > 1 ? activeIndex / (scenes.length - 1) * 100 : 100) + "%";
    const nextScene = scenes[(activeIndex + 1) % scenes.length];
    nextLink.href = "#" + nextScene.id;
    nextLink.setAttribute("aria-label", "Next scene: " + (sceneMap.find(item => item[0] === nextScene.id) || ["", "Next"])[1]);
  }

  function queueSceneUpdate() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(updateScene);
  }
  window.addEventListener("scroll", queueSceneUpdate, { passive: true });
  window.addEventListener("resize", queueSceneUpdate, { passive: true });
  updateScene();
})();
