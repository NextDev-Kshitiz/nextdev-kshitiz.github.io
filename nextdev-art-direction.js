/* NEXTDEV / INDIVIDUAL CARD MOTION — independent scroll drift + varied pointer response */
(() => {
  "use strict";
  if (window.__ND_CARD_MOTION__) return;
  window.__ND_CARD_MOTION__ = true;
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer:fine)").matches;
  if (!cards.length || reduce) return;

  const motion = [
    {x:-8,y:4,r:.38,px:4.2,py:5.4},
    {x:6,y:-10,r:-.48,px:3.2,py:4.2},
    {x:0,y:13,r:.62,px:5.1,py:3.4},
    {x:-9,y:-5,r:-.55,px:3.8,py:5.8},
    {x:10,y:7,r:.42,px:4.8,py:3.6},
    {x:-5,y:-12,r:-.6,px:3.4,py:4.8},
    {x:8,y:-4,r:.72,px:5.3,py:3.2}
  ];
  let queued = false;
  function paint(){
    const h = Math.max(1, innerHeight);
    cards.forEach((card,i)=>{
      const rect = card.getBoundingClientRect();
      const p = Math.max(-1.2,Math.min(1.2,(rect.top + rect.height*.5 - h*.5)/h));
      const m = motion[i % motion.length];
      card.style.setProperty("--nd-drift-x",(p*m.x).toFixed(2)+"px");
      card.style.setProperty("--nd-drift-y",(p*m.y).toFixed(2)+"px");
      card.style.setProperty("--nd-drift-rotate",(p*m.r).toFixed(2)+"deg");
    });
    queued = false;
  }
  function requestPaint(){ if(queued)return; queued=true; requestAnimationFrame(paint); }
  addEventListener("scroll",requestPaint,{passive:true});
  addEventListener("resize",requestPaint,{passive:true});
  paint();

  if(fine){
    cards.forEach((card,i)=>{
      const m=motion[i % motion.length];
      card.addEventListener("pointermove",event=>{
        const r=card.getBoundingClientRect();
        const x=(event.clientX-r.left)/Math.max(1,r.width)-.5;
        const y=(event.clientY-r.top)/Math.max(1,r.height)-.5;
        card.style.transform="perspective(900px) rotateX("+(-y*m.px).toFixed(2)+"deg) rotateY("+(x*m.py).toFixed(2)+"deg) translate3d(0,-5px,0)";
      });
      card.addEventListener("pointerleave",()=>{card.style.transform="";});
    });
  }
})();
