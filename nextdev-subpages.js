/* NEXTDEV / SUBPAGES — scroll rail, calm reveals and page morph */
(() => {
  "use strict";
  if(window.__ND_SUBPAGES__)return;
  window.__ND_SUBPAGES__=true;
  const body=document.body,root=document.documentElement;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress=document.createElement("div");
  progress.className="nd-subpage-progress";progress.setAttribute("aria-hidden","true");progress.innerHTML="<span></span>";body.append(progress);
  const fill=progress.firstElementChild;let queued=false;
  function update(){const max=Math.max(1,root.scrollHeight-window.innerHeight);fill.style.transform="scaleX("+Math.min(1,Math.max(0,window.scrollY/max)).toFixed(4)+")";queued=false;}
  function onScroll(){if(queued)return;queued=true;requestAnimationFrame(update);}
  window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll,{passive:true});update();
  const transition=document.createElement("div");transition.className="nd-subpage-transition";transition.setAttribute("aria-hidden","true");body.append(transition);
  if(!reduce){document.addEventListener("click",event=>{const link=event.target.closest("a[href]");if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==="_blank"||link.hasAttribute("download"))return;const url=new URL(link.href,location.href);if(url.origin!==location.origin||!/\.html?$/i.test(url.pathname)||url.pathname===location.pathname)return;event.preventDefault();body.classList.add("nd-subpage-leaving");transition.classList.add("is-active");window.setTimeout(()=>{location.href=url.href;},430);});}
  window.addEventListener("pageshow",()=>{body.classList.remove("nd-subpage-leaving");transition.classList.remove("is-active");});
  const nodes=Array.from(document.querySelectorAll(".hero,.status-panel,.grid .card,.section,.project,.learning article,.contact"));
  nodes.forEach(node=>node.classList.add("nd-subpage-reveal"));
  if(!reduce&&"IntersectionObserver"in window){body.classList.add("nd-subpage-motion-ready");const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:"0px 0px -5% 0px"});nodes.forEach(node=>observer.observe(node));}
  else nodes.forEach(node=>node.classList.add("is-visible"));
})();
