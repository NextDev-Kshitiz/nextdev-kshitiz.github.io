/* NEXTDEV / PROJECT ARCHIVE — four views + local-only telemetry */
(() => {
  "use strict";
  const root = document.querySelector("#projects");
  const rail = root && root.querySelector("#projectRail");
  if (!root || !rail || root.dataset.archiveReady === "true") return;
  root.dataset.archiveReady = "true";

  const cards = Array.from(rail.querySelectorAll(".project-slide"));
  const startedAt = performance.now();
  let interactions = 0;
  let activeView = "carousel";

  const tools = document.createElement("div");
  tools.className = "project-archive-tools";
  tools.innerHTML = `
    <div class="project-telemetry" aria-label="Project archive telemetry">
      <span class="project-telemetry-item">ASSETS <strong data-archive-assets>00 / 00</strong></span>
      <span class="project-telemetry-item">SESSION <strong data-archive-time>00:00</strong></span>
      <span class="project-telemetry-item">ACTIONS <strong data-archive-actions>000</strong></span>
    </div>
    <div class="project-view-switch" role="group" aria-label="Choose project layout">
      <button type="button" data-view="carousel" aria-pressed="true">Carousel</button>
      <button type="button" data-view="grid" aria-pressed="false">Grid</button>
      <button type="button" data-view="stack" aria-pressed="false">Stack</button>
      <button type="button" data-view="index" aria-pressed="false">Index</button>
    </div>`;
  const heading = root.querySelector(".projects-heading");
  if (heading) heading.insertAdjacentElement("afterend", tools);
  const assetNode = tools.querySelector("[data-archive-assets]");
  const timeNode = tools.querySelector("[data-archive-time]");
  const actionNode = tools.querySelector("[data-archive-actions]");
  const buttons = Array.from(tools.querySelectorAll("[data-view]"));

  assetNode.textContent = String(cards.length).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0");
  rail.dataset.view = activeView;

  function countAction() {
    interactions += 1;
    actionNode.textContent = String(interactions).padStart(3, "0");
  }
  function setView(view) {
    if (!["carousel", "grid", "stack", "index"].includes(view)) return;
    activeView = view;
    rail.dataset.view = view;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.view === view)));
    rail.scrollLeft = 0;
    countAction();
  }
  buttons.forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));

  function updateTimer() {
    const total = Math.floor((performance.now() - startedAt) / 1000);
    const minutes = String(Math.floor(total / 60)).padStart(2, "0");
    const seconds = String(total % 60).padStart(2, "0");
    timeNode.textContent = minutes + ":" + seconds;
  }
  updateTimer();
  window.setInterval(updateTimer, 1000);

  let pointerStart = null;
  rail.addEventListener("pointerdown", event => {
    if (activeView !== "carousel" || event.pointerType !== "mouse" || event.button !== 0) return;
    pointerStart = { x: event.clientX, scroll: rail.scrollLeft };
    rail.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", event => {
    if (!pointerStart) return;
    rail.scrollLeft = pointerStart.scroll - (event.clientX - pointerStart.x);
  });
  window.addEventListener("pointerup", () => {
    if (!pointerStart) return;
    pointerStart = null;
    rail.classList.remove("is-dragging");
  });
  rail.addEventListener("click", event => {
    if (event.target.closest("a,button")) countAction();
  });

  const next = root.querySelector("#railNext");
  if (next) next.addEventListener("click", countAction);
  window.addEventListener("pagehide", () => {
    pointerStart = null;
    rail.classList.remove("is-dragging");
  }, { once: true });
})();
