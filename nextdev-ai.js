(() => {
  "use strict";
  if (window.__NEXTDEV_AI_WIDGET__) return;
  window.__NEXTDEV_AI_WIDGET__ = true;
  const endpoint = "https://nextdev-ai-api.jainkshitiz310312.workers.dev/api/chat";
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "/nextdev-ai.css";
  document.head.appendChild(stylesheet);

  const root = document.createElement("div");
  root.id = "ndai";
  const panel = document.createElement("section");
  panel.id = "ndai-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "NextDev AI chat");
  const header = document.createElement("header");
  header.id = "ndai-head";
  const brand = document.createElement("div");
  brand.className = "ndai-brand";
  const mark = document.createElement("div");
  mark.className = "ndai-mark";
  mark.textContent = "✦";
  const brandText = document.createElement("div");
  const name = document.createElement("div");
  name.className = "ndai-name";
  name.textContent = "NextDev AI";
  const tagline = document.createElement("div");
  tagline.className = "ndai-status";
  const dot = document.createElement("span");
  dot.className = "ndai-dot";
  tagline.append(dot, document.createTextNode("Ready to build something?"));
  brandText.append(name, tagline);
  brand.append(mark, brandText);
  const actions = document.createElement("div");
  actions.className = "ndai-actions";
  const resetButton = document.createElement("button");
  resetButton.className = "ndai-icon";
  resetButton.id = "ndai-reset";
  resetButton.type = "button";
  resetButton.setAttribute("aria-label", "New chat");
  resetButton.title = "New chat";
  resetButton.textContent = "↻";
  const closeButton = document.createElement("button");
  closeButton.className = "ndai-icon";
  closeButton.id = "ndai-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close chat");
  closeButton.textContent = "×";
  actions.append(resetButton, closeButton);
  header.append(brand, actions);

  const messages = document.createElement("main");
  messages.id = "ndai-messages";
  messages.setAttribute("aria-live", "polite");
  const welcome = document.createElement("div");
  welcome.className = "ndai-welcome";
  const kicker = document.createElement("div");
  kicker.className = "ndai-kicker";
  kicker.textContent = "NEXTDEV INTELLIGENCE";
  const welcomeTitle = document.createElement("h3");
  welcomeTitle.textContent = "Ideas into something real.";
  const welcomeCopy = document.createElement("p");
  welcomeCopy.textContent = "Explore coding, technology, projects, and the next thing you can build.";
  welcome.append(kicker, welcomeTitle, welcomeCopy);
  messages.append(welcome);

  const chips = document.createElement("div");
  chips.id = "ndai-chips";
  const prompts = ["What is NextDev?", "Suggest a beginner-friendly coding project.", "Help me choose a web development learning path."];
  const chipLabels = ["What is NextDev?", "Project ideas", "Learning path"];
  prompts.forEach((prompt, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.dataset.prompt = prompt;
    chip.textContent = chipLabels[index];
    chips.append(chip);
  });

  const form = document.createElement("form");
  form.id = "ndai-form";
  const input = document.createElement("input");
  input.id = "ndai-input";
  input.maxLength = 300;
  input.autocomplete = "off";
  input.placeholder = "Message NextDev AI...";
  input.setAttribute("aria-label", "Message NextDev AI");
  input.required = true;
  const send = document.createElement("button");
  send.id = "ndai-send";
  send.type = "submit";
  send.setAttribute("aria-label", "Send message");
  send.textContent = "➤";
  form.append(input, send);
  const foot = document.createElement("div");
  foot.className = "ndai-foot";
  foot.textContent = "Fresh session · Chat history is not saved";
  panel.append(header, messages, chips, form, foot);

  const launch = document.createElement("button");
  launch.id = "ndai-launch";
  launch.type = "button";
  launch.setAttribute("aria-label", "Open NextDev AI");
  launch.setAttribute("aria-expanded", "false");
  launch.textContent = "✦";
  root.append(panel, launch);
  document.body.append(root);

  let busy = false;
  function addMessage(text, role) {
    const message = document.createElement("div");
    message.className = "ndai-msg " + (role === "user" ? "ndai-user" : "ndai-bot");
    message.textContent = text;
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
    return message;
  }
  function openChat() {
    panel.classList.add("open");
    launch.setAttribute("aria-expanded", "true");
    input.focus();
  }
  function closeChat() {
    panel.classList.remove("open");
    launch.setAttribute("aria-expanded", "false");
  }
  function resetChat() {
    messages.replaceChildren();
    const fresh = document.createElement("div");
    fresh.className = "ndai-welcome";
    const freshTitle = document.createElement("h3");
    freshTitle.textContent = "What shall we create?";
    const freshCopy = document.createElement("p");
    freshCopy.textContent = "No conversation history is stored.";
    fresh.append(freshTitle, freshCopy);
    messages.append(fresh);
    addMessage("Fresh session ready. Ask me anything.", "bot");
    input.focus();
  }
  async function sendMessage(rawText) {
    const message = rawText.trim();
    if (!message || busy) return;
    if (message.length > 300) {
      addMessage("Keep messages to 300 characters or fewer, then send again.", "bot");
      return;
    }
    addMessage(message, "user");
    input.value = "";
    busy = true;
    send.disabled = true;
    const typing = document.createElement("div");
    typing.className = "ndai-msg ndai-bot";
    typing.textContent = "NextDev AI is thinking…";
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
        signal: controller.signal
      });
      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json") ? await response.json() : {};
      if (!response.ok) {
        const fallback = response.status === 429 ? "NextDev AI is busy. Wait a moment and try again."
          : response.status === 503 ? "NextDev AI needs a service configuration check."
          : response.status === 504 ? "The AI provider took too long to respond. Please try again."
          : response.status >= 500 ? "The AI service is temporarily unavailable. Please try again shortly."
          : "The request could not be completed. Please check your message and try again.";
        throw new Error(typeof data.error === "string" ? data.error.slice(0, 300) : fallback);
      }
      if (typeof data.reply !== "string" || !data.reply.trim()) throw new Error("The AI returned an empty response. Please try again.");
      typing.remove();
      addMessage(data.reply.trim().slice(0, 12000), "bot");
    } catch (error) {
      typing.remove();
      const note = error.name === "AbortError" ? "This request took too long. Please try again."
        : error instanceof TypeError ? "Could not reach the NextDev AI server. Check your connection and try again."
        : "The connection's taking a breather. Please try again in a moment.";
      const serverMessage = error instanceof Error && error.message && error.message.length <= 300
        ? error.message
        : note;
      addMessage(serverMessage, "bot");
    } finally {
      window.clearTimeout(timeout);
      busy = false;
      send.disabled = false;
      input.focus();
    }
  }

  launch.addEventListener("click", () => panel.classList.contains("open") ? closeChat() : openChat());
  closeButton.addEventListener("click", closeChat);
  resetButton.addEventListener("click", resetChat);
  form.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage(input.value);
  });
  chips.querySelectorAll("button").forEach(button => button.addEventListener("click", () => sendMessage(button.dataset.prompt || "")));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("open")) closeChat();
  });
})();