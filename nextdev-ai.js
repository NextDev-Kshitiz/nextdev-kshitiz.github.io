// NextDev AI — responsive, lightweight chat widget.
// Configure window.NEXTDEV_AI_API_URL before this file if the API is hosted separately.
// Stateless by design: no conversation history is stored.
(() => {
  if (window.__NEXTDEV_AI_WIDGET__) return;
  window.__NEXTDEV_AI_WIDGET__ = true;
  const API_ENDPOINT = window.NEXTDEV_AI_API_URL || "/api/chat";
  const css = document.createElement("style");
  css.textContent = `
  #ndai{--blue:#2457df;position:fixed;right:22px;bottom:42px;z-index:99999;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#f8fafc}
  #ndai *{box-sizing:border-box}
  #ndai-launch{width:60px;height:60px;border:0;border-radius:20px;background:linear-gradient(145deg,#3475ff,#173a9c);color:#fff;font-size:25px;cursor:pointer;box-shadow:0 12px 36px #173a9c66;transition:.2s}
  #ndai-launch:hover{transform:translateY(-3px)}
  #ndai-panel{display:none;position:absolute;right:0;bottom:74px;width:390px;max-width:calc(100vw - 28px);height:min(590px,calc(100vh - 120px));min-height:410px;overflow:hidden;flex-direction:column;border:1px solid #ffffff20;border-radius:23px;background:#0b1020;box-shadow:0 28px 90px #020617aa}
  #ndai-panel.open{display:flex;animation:ndai-in .2s ease}
  @keyframes ndai-in{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
  #ndai-head{display:flex;align-items:center;justify-content:space-between;padding:17px;background:radial-gradient(ellipse at 10% 0%,#2457df66,transparent 65%),#111a32;border-bottom:1px solid #ffffff14}
  .ndai-brand{display:flex;align-items:center;gap:11px}.ndai-mark{width:41px;height:41px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(145deg,#3b82f6,#2457df);font-size:20px}
  .ndai-name{font-size:15px;font-weight:800}.ndai-status{font-size:11px;color:#aab8d3;margin-top:3px}.ndai-dot{display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:#34d399}
  .ndai-actions{display:flex;gap:7px}.ndai-icon{width:33px;height:33px;border:1px solid #ffffff20;border-radius:10px;background:#ffffff0a;color:#dbeafe;font-size:17px;cursor:pointer}
  #ndai-messages{flex:1;overflow:auto;padding:16px 14px;scroll-behavior:smooth}
  .ndai-welcome{padding:15px;margin-bottom:14px;border:1px solid #ffffff12;border-radius:16px;background:linear-gradient(135deg,#172344,#111a2d)}
  .ndai-kicker{font-size:10px;font-weight:800;letter-spacing:1.5px;color:#8db0ff;margin-bottom:8px}.ndai-welcome h3{font-size:19px;line-height:1.25;margin:0 0 7px}.ndai-welcome p{font-size:12px;line-height:1.6;color:#aebbd2;margin:0}
  .ndai-msg{max-width:88%;padding:11px 13px;margin:10px 0;border-radius:15px;font-size:13px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}
  .ndai-bot{background:#172033;border:1px solid #ffffff10;color:#e2e8f0;border-bottom-left-radius:5px}.ndai-user{margin-left:auto;background:linear-gradient(135deg,#2457df,#315fca);color:white;border-bottom-right-radius:5px}.ndai-error{background:#321a24;border-color:#7f1d1d;color:#fecaca}
  .ndai-typing{display:flex;gap:5px;align-items:center}.ndai-typing i{width:6px;height:6px;border-radius:50%;background:#9db0d0;animation:ndai-pulse .9s infinite alternate}.ndai-typing i:nth-child(2){animation-delay:.2s}.ndai-typing i:nth-child(3){animation-delay:.4s}@keyframes ndai-pulse{to{opacity:.3;transform:translateY(-3px)}}
  #ndai-chips{display:flex;gap:7px;overflow:auto;padding:10px 13px;border-top:1px solid #ffffff0d}#ndai-chips button{white-space:nowrap;border:1px solid #33456b;border-radius:99px;background:#111c35;color:#c4d5ff;padding:7px 10px;font-size:11px;cursor:pointer}
  #ndai-form{display:flex;gap:8px;padding:12px;background:#0b1020;border-top:1px solid #ffffff12}#ndai-input{min-width:0;flex:1;border:1px solid #334155;border-radius:13px;background:#151e31;color:#fff;padding:12px;font:inherit;font-size:13px;outline:none}#ndai-input:focus{border-color:#4c7df0;box-shadow:0 0 0 3px #2457df25}#ndai-input::placeholder{color:#71809b}
  #ndai-send{width:44px;border:0;border-radius:13px;background:#2457df;color:white;font-size:17px;cursor:pointer}#ndai-send:disabled{opacity:.45;cursor:wait}.ndai-foot{text-align:center;padding:0 10px 10px;color:#64748b;font-size:10px;background:#0b1020}
  @media(max-width:480px){#ndai{right:13px;bottom:58px}#ndai-panel{right:-3px;bottom:70px;width:calc(100vw - 20px);max-width:calc(100vw - 20px);height:min(640px,calc(100dvh - 95px))}#ndai-launch{width:56px;height:56px}}
  @media(prefers-reduced-motion:reduce){#ndai-panel.open{animation:none}.ndai-typing i{animation:none}}
  `;
  document.head.appendChild(css);
  const root=document.createElement("div");root.id="ndai";
  root.innerHTML=`
    <section id="ndai-panel" role="dialog" aria-label="NextDev AI chat">
      <header id="ndai-head"><div class="ndai-brand"><div class="ndai-mark">✦</div><div><div class="ndai-name">NextDev AI</div><div class="ndai-status"><span class="ndai-dot"></span>Ready to build something?</div></div></div>
      <div class="ndai-actions"><button class="ndai-icon" id="ndai-reset" type="button" aria-label="New chat" title="New chat">↻</button><button class="ndai-icon" id="ndai-close" type="button" aria-label="Close chat">×</button></div></header>
      <main id="ndai-messages" aria-live="polite"><div class="ndai-welcome"><div class="ndai-kicker">NEXTDEV INTELLIGENCE</div><h3>Ideas into something real.</h3><p>Explore coding, technology, projects, and the next thing you can build.</p></div><div class="ndai-msg ndai-bot">Hey! I'm NextDev AI. What are we exploring today?</div></main>
      <div id="ndai-chips"><button type="button" data-prompt="What is NextDev?">What is NextDev?</button><button type="button" data-prompt="Suggest a beginner-friendly coding project.">Project ideas</button><button type="button" data-prompt="Help me choose a web development learning path.">Learning path</button></div>
      <form id="ndai-form"><input id="ndai-input" maxlength="4000" autocomplete="off" placeholder="Message NextDev AI..." aria-label="Message NextDev AI" required><button id="ndai-send" type="submit" aria-label="Send message">➤</button></form>
      <div class="ndai-foot">Fresh session · Chat history is not saved</div>
    </section><button id="ndai-launch" type="button" aria-label="Open NextDev AI" aria-expanded="false">✦</button>`;
  document.body.appendChild(root);
  const panel=root.querySelector("#ndai-panel"),launch=root.querySelector("#ndai-launch"),input=root.querySelector("#ndai-input"),messages=root.querySelector("#ndai-messages"),send=root.querySelector("#ndai-send");
  let busy=false;
  const open=()=>{panel.classList.add("open");launch.setAttribute("aria-expanded","true");input.focus()};
  const close=()=>{panel.classList.remove("open");launch.setAttribute("aria-expanded","false")};
  function add(text,role,error=false){const el=document.createElement("div");el.className="ndai-msg "+(role==="user"?"ndai-user":"ndai-bot")+(error?" ndai-error":"");el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el}
  function reset(){messages.replaceChildren();const w=document.createElement("div");w.className="ndai-welcome";w.innerHTML='<div class="ndai-kicker">FRESH SESSION</div><h3>What shall we create?</h3><p>No conversation history is stored.</p>';messages.appendChild(w);add("Fresh session ready. Ask me anything.","bot");input.focus()}
  async function ask(raw){
    const prompt=raw.trim();
    if(!prompt||busy)return;
    add(prompt,"user");input.value="";
    const normalized=prompt.toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
    const rude=/^(shut up|shut it|be quiet|stop talking|go away|you suck|idiot|stupid|dumb|useless)$/.test(normalized);
    const short=normalized.length<=12&&normalized.split(" ").length<=2;
    if(rude||short){
      add(rude?"Fair enough — I'll stay quiet until you've got a build idea.":"Short message received. Drop a question or build idea whenever you're ready.","bot");
      return;
    }
    busy=true;send.disabled=true;
    const dots=document.createElement("div");
    dots.className="ndai-msg ndai-bot ndai-typing";
    dots.setAttribute("aria-label","NextDev AI is thinking");
    dots.innerHTML="<i></i><i></i><i></i>";
    messages.appendChild(dots);messages.scrollTop=messages.scrollHeight;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),40000);
    try{
      const response=await fetch(API_ENDPOINT,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({message:prompt}),
        signal:controller.signal
      });
      const contentType=response.headers.get("content-type")||"";
      const data=contentType.includes("application/json")?await response.json():{};
      if(!response.ok){
        const fallback=response.status===429?"NextDev AI is busy. Wait a moment and try again."
          :response.status===503?"NextDev AI needs an administrator to check its service configuration."
          :response.status===504?"The AI provider took too long to respond. Please try again."
          :response.status>=500?"The AI service is temporarily unavailable. Please try again shortly."
          :"The request could not be completed. Please check your message and try again.";
        throw new Error(typeof data.error==="string"&&data.error.trim()?data.error:fallback);
      }
      if(typeof data.reply!=="string"||!data.reply.trim())throw new Error("The AI returned an empty response. Please try again.");
      dots.remove();add(data.reply.trim(),"bot");
    }catch(err){
      dots.remove();
      let msg;
      if(err.name==="AbortError")msg="This request took too long. Please try again.";
      else if(err instanceof TypeError)msg="Could not reach the NextDev AI server. Check your connection and try again.";
      else msg=err.message||"Something went wrong. Please try again.";
      add("The connection's taking a breather. I'll be here when the next build idea is ready.","bot");
    }finally{
      clearTimeout(timer);busy=false;send.disabled=false;input.focus();
    }
  }
  launch.addEventListener("click",()=>panel.classList.contains("open")?close():open());root.querySelector("#ndai-close").addEventListener("click",close);root.querySelector("#ndai-reset").addEventListener("click",reset);
  root.querySelector("#ndai-form").addEventListener("submit",e=>{e.preventDefault();ask(input.value)});root.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>ask(b.dataset.prompt||"")));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open"))close()});
})();