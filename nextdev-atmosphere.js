/* NEXTDEV / ND-006 ATMOSPHERE ENGINE
   Scroll-reactive depth, editorial reveals and restrained lateral motion. */
(() => {
  "use strict";
  if (window.__ND_ATMOSPHERE__) return;
  window.__ND_ATMOSPHERE__ = true;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const revealTargets = Array.from(document.querySelectorAll(
    ".work-heading,.archive-bar,.archive-hint,.maker-log-intro,.maker-project,.maker-activity-head,.maker-timeline li,.about-grid,.academy-grid,.nd-lab-head,.nd-lab-grid,.closing-section h2,.closing-section p"
  ));
  revealTargets.forEach((node,index) => {
    node.classList.add("nd-atmo-reveal");
    node.style.transitionDelay = reduce ? "0ms" : Math.min(index%4,3)*75+"ms";
  });
  if ("IntersectionObserver" in window && !reduce) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("nd-atmo-visible");
        observer.unobserve(entry.target);
      });
    },{threshold:.12,rootMargin:"0px 0px -6% 0px"});
    revealTargets.forEach(node=>observer.observe(node));
  } else {
    revealTargets.forEach(node=>node.classList.add("nd-atmo-visible"));
  }
  let frame=0;
  function paint(){
    frame=0;
    if(reduce || window.innerWidth<761){
      cards.forEach(card=>{card.style.setProperty("--nd-side-drift","0px");card.style.setProperty("--nd-rise","0px");card.style.setProperty("--nd-art-zoom","1");card.style.setProperty("--nd-art-rise","0px");});
      return;
    }
    const vh=window.innerHeight||800;
    cards.forEach((card,index)=>{
      const rect=card.getBoundingClientRect();
      const center=(rect.top+rect.height*.5-vh*.5)/(vh*.75);
      const proximity=Math.max(-1,Math.min(1,center));
      const direction=index%2===0?1:-1;
      const drift=(proximity*direction*13).toFixed(2)+"px";
      const rise=(Math.abs(proximity)*-3.5).toFixed(2)+"px";
      const zoom=(1.018-Math.min(1,Math.abs(proximity))*.018).toFixed(3);
      const artRise=(Math.max(-1,Math.min(1,proximity))*-5).toFixed(2)+"px";
      card.style.setProperty("--nd-side-drift",drift);
      card.style.setProperty("--nd-rise",rise);
      card.style.setProperty("--nd-art-zoom",zoom);
      card.style.setProperty("--nd-art-rise",artRise);
    });
  }
  function requestPaint(){if(frame)return;frame=requestAnimationFrame(paint);}
  window.addEventListener("scroll",requestPaint,{passive:true});
  window.addEventListener("resize",requestPaint,{passive:true});
  paint();
  /* Physical-feeling annotations, fixed in the composition rather than floating randomly. */
  [".work-section",".maker-log-section",".about-section"].forEach((selector,index)=>{
    const section=document.querySelector(selector);
    if(!section)return;
    const marker=document.createElement("span");
    marker.className="nd-atmo-marker "+(index===1?"nd-atmo-marker-two":"nd-atmo-marker-one");
    marker.setAttribute("aria-hidden","true");
    marker.textContent=["ARCHIVE / 001","PROCESS / 002","MAKER / 003"][index];
    section.append(marker);
  });
})();