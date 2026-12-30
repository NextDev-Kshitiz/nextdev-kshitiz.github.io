/* NEXTDEV / ND-004 HYBRID INTERACTIONS — pointer, lab, parallax and SVG distortion */
(() => {
  "use strict";
  if (window.__NEXTDEV_HYBRID__) return;
  window.__NEXTDEV_HYBRID__ = true;
  const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=matchMedia("(pointer:fine)").matches;
  const root=document.documentElement;

  // Variable-font tropism: the hero responds gently to pointer position.
  const headline=$(".hero-headline");
  if(headline&&fine&&!reduce){
    headline.addEventListener("pointermove",e=>{
      const r=headline.getBoundingClientRect();
      const x=(e.clientX-r.left)/Math.max(1,r.width);
      const y=(e.clientY-r.top)/Math.max(1,r.height);
      root.style.setProperty("--nd-tropism-weight",String(Math.round(480+(1-y)*220)));
      headline.style.letterSpacing=(-.095+x*.014)+"em";
      headline.style.transform="translate3d("+((x-.5)*4).toFixed(1)+"px,"+((y-.5)*3).toFixed(1)+"px,0)";
    });
    headline.addEventListener("pointerleave",()=>{
      root.style.setProperty("--nd-tropism-weight","650");
      headline.style.letterSpacing="";
      headline.style.transform="";
    });
  }

  // CSS 3D tilt and a moving spotlight on featured project objects.
  if(fine&&!reduce){
    $$(".nd-feature-card").forEach(card=>{
      card.addEventListener("pointermove",e=>{
        const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        card.style.setProperty("--nd-card-x",(x*100)+"%");
        card.style.setProperty("--nd-card-y",(y*100)+"%");
        card.style.setProperty("--nd-card-rx",((.5-y)*6).toFixed(2)+"deg");
        card.style.setProperty("--nd-card-ry",((x-.5)*8).toFixed(2)+"deg");
        card.style.setProperty("--nd-card-spot",".95");
        card.classList.add("nd-card-tilt");
      });
      card.addEventListener("pointerleave",()=>{
        card.style.setProperty("--nd-card-spot","0");
        card.style.setProperty("--nd-card-rx","0deg");
        card.style.setProperty("--nd-card-ry","0deg");
        card.classList.remove("nd-card-tilt");
      });
    });
    $$(".project-slide").forEach(card=>{
      card.addEventListener("pointermove",e=>{
        const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        card.style.setProperty("--nd-spot-x",(x*100)+"%");
        card.style.setProperty("--nd-spot-y",(y*100)+"%");
        card.style.setProperty("--nd-spot-opacity",".8");
        const art=$(".slide-art",card);
        if(art)art.style.setProperty("--nd-parallax",((.5-y)*-9).toFixed(2)+"px");
      });
      card.addEventListener("pointerleave",()=>{
        card.style.setProperty("--nd-spot-opacity","0");
        const art=$(".slide-art",card);
        if(art)art.style.setProperty("--nd-parallax","0px");
      });
    });
  }

  // Magnetic controls: a small attraction, never enough to move the hit target away.
  if(fine&&!reduce){
    $$(".hero-primary,.button-light,.button-outline,.rail-controls button,.playground-action").forEach(control=>{
      control.addEventListener("pointermove",e=>{
        const r=control.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
        control.style.transform="translate3d("+(dx*.07).toFixed(1)+"px,"+(dy*.09).toFixed(1)+"px,0)";
      });
      control.addEventListener("pointerleave",()=>control.style.transform="");
    });
  }

  // SVG displacement map: only enabled while hovering the hero portrait.
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");
  svg.innerHTML='<filter id="nd-liquid"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="2" seed="4" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="0"/></filter>';
  document.body.prepend(svg);
  const frame=$(".hero-frame"),displacement=$("#nd-liquid feDisplacementMap");
  if(frame&&displacement&&fine&&!reduce){
    frame.addEventListener("pointerenter",()=>{frame.classList.add("nd-liquid-on");displacement.setAttribute("scale","13");});
    frame.addEventListener("pointerleave",()=>{displacement.setAttribute("scale","0");frame.classList.remove("nd-liquid-on");});
  }

  // Existing code playground gains a real speed control and an optional sound mirror.
  const playground=$("#codePlayground");
  if(playground){
    const speed=$("#ndLabSpeed",playground),readout=$("output",playground),rotor=$(".nd-hero-engine .nd-engine-rotor");
    if(speed){
      speed.addEventListener("input",()=>{
        const amount=Number(speed.value);
        if(readout)readout.textContent=amount.toFixed(1)+"×";
        if(rotor)rotor.style.animationDuration=(18/amount)+"s";
      });
    }
    const soundButton=$("#ndLabSound",playground),headerSound=$(".nd-sound-toggle");
    if(soundButton){
      const sync=()=>{const on=headerSound?.getAttribute("aria-pressed")==="true";soundButton.setAttribute("aria-pressed",String(on));soundButton.textContent=on?"ENGINE SOUND / ON":"ENGINE SOUND / OFF";};
      soundButton.addEventListener("click",()=>{if(headerSound)headerSound.click();sync();});
      if(headerSound&&"MutationObserver"in window)new MutationObserver(sync).observe(headerSound,{attributes:true,attributeFilter:["aria-pressed"]});
      sync();
    }
  }

  // Low-cost scroll parallax on the existing project artwork.
  let queued=false;
  const paintParallax=()=>{
    $$(".project-slide .slide-art").forEach(art=>{
      if(art.matches(":hover"))return;
      const r=art.getBoundingClientRect();
      const p=(r.top+r.height*.5-innerHeight*.5)/Math.max(1,innerHeight);
      art.style.setProperty("--nd-parallax",(Math.max(-1,Math.min(1,p))*-6).toFixed(2)+"px");
    });
    queued=false;
  };
  const onScroll=()=>{if(queued)return;queued=true;requestAnimationFrame(paintParallax);};
  if(!reduce){addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll,{passive:true});paintParallax();}
})();