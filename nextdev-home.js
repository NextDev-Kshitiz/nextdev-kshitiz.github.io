(() => {
  "use strict";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sections = ["discover", "founder", "projects", "lab", "approach", "connect"]
    .map(id => document.getElementById(id)).filter(Boolean);
  const progress = document.getElementById("scrollProgress");
  const meter = document.querySelector(".scroll-meter");
  const menu = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  const rail = document.createElement("div");
  rail.className = "registration-rail";
  rail.setAttribute("aria-hidden", "true");
  const railFill = document.createElement("span");
  railFill.className = "registration-rail-fill";
  const coordinate = document.createElement("span");
  coordinate.className = "registration-coordinate";
  coordinate.textContent = "01";
  rail.append(railFill, coordinate);
  document.body.appendChild(rail);

  function updatePagePosition() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    const rounded = Math.round(percent * 100);
    const snapped = String(Math.round(rounded / 5) * 5);
    railFill.setAttribute("data-progress", snapped);
    if (progress) progress.setAttribute("data-progress", snapped);
    if (meter) meter.setAttribute("aria-valuenow", String(rounded));
    let active = 0;
    let closest = Infinity;
    sections.forEach((section, index) => {
      const distance = Math.abs(section.getBoundingClientRect().top - window.innerHeight * 0.28);
      if (distance < closest) { closest = distance; active = index; }
    });
    coordinate.textContent = String(active + 1).padStart(2, "0");
  }

  const motionGroups = [
    ".scene-label",
    ".discover-card",
    ".intro-layout > *, .intro-bottom",
    ".founder-layout > *",
    ".project-slide",
    ".lab-layout > *, .lab-row",
    ".playground-top, .playground-tabs, .playground-stage, .playground-controls",
    ".manifesto-overline, .manifesto h2, .manifesto-copy, .principle",
    ".closing-content > *"
  ];
  motionGroups.forEach(selector => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add("motion-item");
      element.style.setProperty("--motion-delay", (index * 100) + "ms");
    });
  });

  const motionTargets = document.querySelectorAll(".reveal, .motion-item");
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    motionTargets.forEach(element => revealObserver.observe(element));
  } else {
    motionTargets.forEach(element => element.classList.add("visible"));
  }

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(isOpen));
      menu.textContent = isOpen ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.textContent = "☰";
    }));
  }

  const playground = document.getElementById("codePlayground");
  if (playground) {
    const blockBox = document.getElementById("playBlocks");
    const caption = document.getElementById("playCaption");
    const status = document.getElementById("playStatus");
    const stepButton = document.getElementById("playStep");
    const resetButton = document.getElementById("playReset");
    const modeLabel = document.getElementById("playModeLabel");
    const explanation = Array.from(document.querySelectorAll("#playExplanation li"));
    const tabs = Array.from(document.querySelectorAll("[data-play-mode]"));
    const values = [4, 1, 5, 2, 3];
    const descriptions = {
      loop: ["Start at the first block.", "Visit one block at a time.", "Stop after all five blocks."],
      condition: ["Read the current number.", "Check: is it greater than 3?", "Keep it only when the condition is true."],
      sort: ["Compare two neighbouring numbers.", "Swap them if the left one is larger.", "Repeat until every value is in order."]
    };
    const blocks = Array.from(blockBox.querySelectorAll(".playground-block"));
    const blockFor = new Map(blocks.map(block => [Number(block.dataset.value), block]));
    let mode = "loop";
    let actions = [];
    let stepIndex = 0;

    function makeActions() {
      const result = [];
      if (mode === "loop") {
        values.forEach((value, index) => result.push({
          order: values.slice(), active: [value], line: index === 0 ? 0 : index === 4 ? 2 : 1,
          note: "Visiting " + value + ". One position completed."
        }));
      } else if (mode === "condition") {
        values.forEach(value => {
          const passes = value > 3;
          result.push({
            order: values.slice(), active: [value], line: passes ? 2 : 1,
            note: value + (passes ? " is greater than 3 — keep it." : " is not greater than 3 — skip it.")
          });
        });
      } else {
        const sorted = values.slice();
        for (let end = sorted.length - 1; end > 0; end--) {
          for (let index = 0; index < end; index++) {
            const left = sorted[index];
            const right = sorted[index + 1];
            const swap = left > right;
            if (swap) {
              sorted[index] = right;
              sorted[index + 1] = left;
            }
            result.push({
              order: sorted.slice(), active: [left, right], line: swap ? 1 : 0,
              note: swap ? "Swap " + left + " and " + right + "." : "Keep " + left + " and " + right + " in this order."
            });
          }
        }
        result.push({ order: sorted.slice(), active: [], line: 2, note: "All neighbouring values are in order. Sorting complete." });
      }
      return result;
    }

    function moveBlocks(order, active) {
      blocks.forEach(block => {
        const value = Number(block.dataset.value);
        const destination = order.indexOf(value);
        const origin = values.indexOf(value);
        block.setAttribute("data-shift", String(destination - origin));
        block.classList.toggle("is-active", active.includes(value));
        block.classList.toggle("is-checked", mode === "condition" && active.includes(value) && value > 3);
      });
      blockBox.setAttribute("aria-label", "Numbers in current order: " + order.join(", "));
    }

    function reset() {
      stepIndex = 0;
      actions = makeActions();
      blocks.forEach(block => {
        block.setAttribute("data-shift", "0");
        block.classList.remove("is-active", "is-checked");
      });
      explanation.forEach((item, index) => {
        item.querySelector("div").textContent = descriptions[mode][index];
        item.classList.toggle("is-current", index === 0);
      });
      modeLabel.textContent = mode.toUpperCase();
      caption.textContent = "Ready. Press Step to watch the " + mode + " logic.";
      status.textContent = "READY / 00 OF " + String(actions.length).padStart(2, "0");
      stepButton.disabled = false;
      stepButton.textContent = "STEP →";
      blockBox.setAttribute("aria-label", "Numbers: " + values.join(", "));
    }

    tabs.forEach(tab => tab.addEventListener("click", () => {
      mode = tab.dataset.playMode;
      tabs.forEach(item => item.setAttribute("aria-pressed", String(item === tab)));
      reset();
    }));

    stepButton.addEventListener("click", () => {
      if (stepIndex >= actions.length) return;
      const action = actions[stepIndex];
      moveBlocks(action.order, action.active);
      explanation.forEach((item, index) => item.classList.toggle("is-current", index === action.line));
      caption.textContent = action.note;
      stepIndex++;
      const complete = stepIndex === actions.length;
      status.textContent = (complete ? "DONE" : "STEP") + " / " + String(stepIndex).padStart(2, "0") + " OF " + String(actions.length).padStart(2, "0");
      if (complete) {
        stepButton.disabled = true;
        stepButton.textContent = "COMPLETE ✓";
      }
    });

    resetButton.addEventListener("click", reset);
    reset();
  }

  window.addEventListener("scroll", updatePagePosition, { passive: true });
  window.addEventListener("resize", updatePagePosition, { passive: true });
  updatePagePosition();
})();