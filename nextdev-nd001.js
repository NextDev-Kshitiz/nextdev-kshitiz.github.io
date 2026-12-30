/* ND / 001 — scroll choreography + continuous engineering thoughtline */
(()=>{"use strict";if(window.__NEXTDEV_ND001__)return;window.__NEXTDEV_ND001__=true;
const doc=document.documentElement,body=document.body,svg=document.getElementById("ndThoughtline"),path=document.getElementById("ndThoughtPath");
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sectionIds=["home","discover","founder","projects","f1-speed","lab","approach","connect"];
const getSections=()=>sectionIds.map(id=>document.getElementById(id)).filter(Boolean);
let pathLength=1,frame=0,lastWidth=0,lastHeight=0;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function buildThoughtline(){if(!svg||!path||reduce)return;const w=Math.max(doc.clientWidth,window.innerWidth),h=Math.max(body.scrollHeight,doc.scrollHeight),gutter=Math.min(46,Math.max(18,w*.035));
const pts=getSections().map((el,i)=>{const r=el.getBoundingClientRect(),y=r.top+window.scrollY+Math.min(Math.max(130,r.height*.22),260),side=i%2===0?1:-1;return{x:side>0?w-gutter:gutter,y};});
let d="";pts.forEach((p,i)=>{if(i===0){d="M "+p.x+" "+p.y;return;}const prev=pts[i-1],mid=(prev.y+p.y)/2,bend=(i%2===0?-1:1)*Math.min(90,w*.09);d+=" C "+(prev.x+bend)+" "+(mid-50)+", "+(p.x-bend)+" "+(mid+50)+", "+p.x+" "+p.y;});
svg.style.height=h+"px";svg.setAttribute("viewBox","0 0 "+w+" "+h);path.setAttribute("d",d);pathLength=path.getTotalLength()||1;path.style.strokeDasharray=String(pathLength);lastWidth=w;lastHeight=h;updateThoughtline();}
function updateThoughtline(){if(!svg||!path||reduce)return;const max=Math.max(1,doc.scrollHeight-window.innerHeight),progress=clamp(window.scrollY/max,0,1);doc.style.setProperty("--nd-rgb-hue",String((205+progress*360)%360));doc.style.setProperty("--nd-rgb-power",String(.16+Math.sin(progress*Math.PI)*.18));path.style.strokeDashoffset=String(pathLength*(1-progress));svg.style.opacity=String(.3+progress*.5);const meter=document.querySelector(".scroll-meter");if(meter)meter.setAttribute("aria-valuenow",String(Math.round(progress*100)));}
function revealOnScroll(){const nodes=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)||reduce){nodes.forEach(n=>n.classList.add("is-visible"));return;}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:"0px 0px -7% 0px"});nodes.forEach(n=>observer.observe(n));}
function scrollMotion(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;updateThoughtline();if(reduce)return;const vh=window.innerHeight;document.querySelectorAll(".scene").forEach(section=>{const r=section.getBoundingClientRect(),center=(r.top+r.height*.5-vh*.5)/vh;section.style.setProperty("--nd-scene-drift",String(clamp(center,-1.2,1.2)));});const hero=document.querySelector(".hero");if(hero)hero.style.setProperty("--nd-hero-progress",String(clamp(window.scrollY/Math.max(1,hero.offsetHeight),0,1)));});}
function boot(){if(svg)svg.style.display=reduce?"none":"block";buildThoughtline();revealOnScroll();scrollMotion();}
window.addEventListener("scroll",scrollMotion,{passive:true});window.addEventListener("resize",()=>{if(lastWidth!==window.innerWidth||Math.abs(lastHeight-doc.scrollHeight)>80)buildThoughtline();scrollMotion();},{passive:true});
window.addEventListener("load",()=>{buildThoughtline();scrollMotion();},{once:true});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(buildThoughtline).catch(()=>{});
if("ResizeObserver"in window){const ro=new ResizeObserver(()=>buildThoughtline());getSections().forEach(s=>ro.observe(s));}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();