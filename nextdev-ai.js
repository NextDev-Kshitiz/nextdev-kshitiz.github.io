// NextDevelopers AI — High-Converting Promo & Visitor Engagement Widget
// Add to any page: <script src="nextdev-ai.js"></script>

(function () {
    const PITCHES = {
        why: "NextDevelopers is where you go from watching tutorials to building real-world projects, attending live classes, and shipping your own portfolio—all with Team Revenge!",
        courses: "Level up fast with hands-on Courses at nextdevelopers.in/courses.html—Python, Web Dev, and real project building.",
        live: "Don't learn alone! Join our interactive Live Classes at nextdevelopers.in/liveclasses.html and get direct guidance.",
        portfolio: "See what our developers are building at nextdevelopers.in/Portfolio.html—and get inspired to launch your own!",
        join: "Ready to start? Jump into our developer community at nextdevelopers.in/nexus.html and create your free profile!"
    };

    const style = document.createElement("style");
    style.textContent = `
        @keyframes ndPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.7); }
            50% { box-shadow: 0 0 0 14px rgba(99,102,241,0); }
        }
        #nd-ai-wrap {
            position: fixed; bottom: 22px; right: 22px; z-index: 99999;
            font-family: system-ui, -apple-system, sans-serif;
        }
        #nd-ai-nudge {
            position: absolute; bottom: 72px; right: 0; width: 240px;
            background: rgba(15, 23, 42, 0.92); backdrop-filter: blur(12px);
            color: #f8fafc; padding: 12px 14px; border-radius: 14px;
            border: 1px solid rgba(99,102,241,0.5); font-size: 13px;
            box-shadow: 0 12px 30px rgba(0,0,0,0.45); cursor: pointer;
            display: none; animation: ndFadeIn 0.3s ease;
        }
        #nd-ai-toggle {
            width: 60px; height: 60px; border-radius: 50%; border: none;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899);
            color: #fff; font-size: 26px; cursor: pointer;
            animation: ndPulse 2.2s infinite;
            display: flex; align-items: center; justify-content: center;
        }
        #nd-ai-box {
            position: absolute; bottom: 76px; right: 0;
            width: 355px; max-width: calc(100vw - 32px); height: 480px;
            background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(16px);
            color: #f8fafc; border: 1px solid rgba(139,92,246,0.45);
            border-radius: 18px; box-shadow: 0 20px 50px rgba(0,0,0,0.6);
            display: none; flex-direction: column; overflow: hidden;
        }
        #nd-ai-header {
            padding: 14px 16px;
            background: linear-gradient(135deg, #2563eb, #7c3aed);
            display: flex; justify-content: space-between; align-items: center;
        }
        #nd-ai-header strong { font-size: 15px; display: block; }
        #nd-ai-header small { font-size: 11px; opacity: 0.9; }
        #nd-ai-close { background: none; border: none; color: #fff; font-size: 20px; cursor: pointer; }
        #nd-ai-messages {
            flex: 1; padding: 12px; overflow-y: auto;
            display: flex; flex-direction: column; gap: 10px; font-size: 13.5px; line-height: 1.45;
        }
        .nd-msg { padding: 10px 12px; border-radius: 12px; max-width: 86%; }
        .nd-bot { background: #1e293b; align-self: flex-start; border-bottom-left-radius: 4px; border: 1px solid #334155; }
        .nd-user { background: linear-gradient(135deg, #2563eb, #7c3aed); align-self: flex-end; border-bottom-right-radius: 4px; }
        #nd-ai-chips {
            padding: 8px 10px; display: flex; flex-wrap: wrap; gap: 6px;
            border-top: 1px solid #1e293b; background: rgba(15,23,42,0.8);
        }
        .nd-chip {
            padding: 5px 10px; border-radius: 999px; border: 1px solid #4f46e5;
            background: rgba(79,70,229,0.18); color: #c7d2fe; font-size: 12px;
            cursor: pointer; transition: 0.2s;
        }
        .nd-chip:hover { background: #4f46e5; color: #fff; }
        #nd-ai-form { display: flex; padding: 10px; gap: 8px; border-top: 1px solid #334155; }
        #nd-ai-input {
            flex: 1; padding: 9px 12px; border-radius: 10px; border: 1px solid #334155;
            background: #1e293b; color: #fff; outline: none; font-size: 13.5px;
        }
        #nd-ai-send {
            padding: 9px 14px; border-radius: 10px; border: none;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            color: #fff; font-weight: 600; cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement("div");
    wrap.id = "nd-ai-wrap";
    wrap.innerHTML = `
        <div id="nd-ai-nudge">Want to build real projects &amp; level up? Ask me about <strong>NextDevelopers</strong>!</div>
        <div id="nd-ai-box">
            <div id="nd-ai-header">
                <div><strong>NextDevelopers AI</strong><small>Your Guide to Coding &amp; Projects</small></div>
                <button id="nd-ai-close">&times;</button>
            </div>
            <div id="nd-ai-messages">
                <div class="nd-msg nd-bot">
                    Hey! Welcome to <strong>NextDevelopers</strong>. Pick a topic below or ask me anything about our courses, live classes, and projects!
                </div>
            </div>
            <div id="nd-ai-chips">
                <button class="nd-chip" data-key="why">Why NextDev?</button>
                <button class="nd-chip" data-key="courses">Courses</button>
                <button class="nd-chip" data-key="live">Live Classes</button>
                <button class="nd-chip" data-key="portfolio">Portfolio</button>
                <button class="nd-chip" data-key="share">Share Site</button>
            </div>
            <form id="nd-ai-form">
                <input id="nd-ai-input" type="text" placeholder="Ask about NextDevelopers..." required />
                <button id="nd-ai-send" type="submit">Send</button>
            </form>
        </div>
        <button id="nd-ai-toggle" title="NextDevelopers AI">&#9889;</button>
    `;
    document.body.appendChild(wrap);

    const box = document.getElementById("nd-ai-box");
    const nudge = document.getElementById("nd-ai-nudge");
    const msgs = document.getElementById("nd-ai-messages");
    const input = document.getElementById("nd-ai-input");

    setTimeout(() => {
        if (box.style.display !== "flex") nudge.style.display = "block";
    }, 3000);

    function openBox() {
        nudge.style.display = "none";
        box.style.display = "flex";
    }

    document.getElementById("nd-ai-toggle").addEventListener("click", () => {
        box.style.display === "flex" ? (box.style.display = "none") : openBox();
    });
    nudge.addEventListener("click", openBox);
    document.getElementById("nd-ai-close").addEventListener("click", () => (box.style.display = "none"));

    function addMsg(text, isUser) {
        const div = document.createElement("div");
        div.className = `nd-msg ${isUser ? "nd-user" : "nd-bot"}`;
        div.textContent = text;
        msgs.appendChild(div);
        msgs.scrollTop = msgs.scrollHeight;
    }

    document.querySelectorAll(".nd-chip").forEach((chip) => {
        chip.addEventListener("click", async () => {
            const key = chip.getAttribute("data-key");
            if (key === "share") {
                if (navigator.share) {
                    await navigator.share({ title: "NextDevelopers", url: "https://nextdevelopers.in" });
                } else {
                    navigator.clipboard.writeText("https://nextdevelopers.in");
                    addMsg("Link copied! Share https://nextdevelopers.in with your friends!", false);
                }
                return;
            }
            addMsg(chip.textContent, true);
            setTimeout(() => addMsg(PITCHES[key], false), 200);
        });
    });

    // Backend endpoint (never put any API key in this frontend file)
    const API_ENDPOINT = "/api/chat";

    document.getElementById("nd-ai-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        addMsg(q, true);
        input.value = "";

        try {
            const res = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: q })
            });
            if (!res.ok) throw new Error("Backend unavailable");
            const data = await res.json();
            addMsg(data.reply, false);
        } catch {
            // Graceful fallback if backend is not running yet
            const low = q.toLowerCase();
            let reply = PITCHES.why;
            if (low.includes("course") || low.includes("learn")) reply = PITCHES.courses;
            else if (low.includes("live") || low.includes("class")) reply = PITCHES.live;
            else if (low.includes("portfolio") || low.includes("project")) reply = PITCHES.portfolio;
            else if (low.includes("join") || low.includes("nexus") || low.includes("sign")) reply = PITCHES.join;
            addMsg(reply, false);
        }
    });
})();
