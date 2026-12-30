/* NEXTDEV / ART DIRECTION MOTION — CSS 3D, scroll-bound, low overhead */
(() => {
"use strict";
if(window.__NEXTDEV_ART_DIRECTION__)return;
window.__NEXTDEV_ART_DIRECTION__=true;
const root=document.documentElement,hero=document.querySelector(".hero"),engine=document.querySelector(".nd-hero-engine");
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(engine){
engine.innerHTML='<div class="nd-engine-shell"></div><div class="nd-engine-rotor">'+Array.from({length:9},()=>'<i class="nd-engine-blade"></i>').join("")+'<div class="nd-engine-hub"></div></div><div class="nd-engine-cross"></div><div class="nd-engine-label">ND / TURBINE STUDY 001<b>COMPRESSOR STAGE · 09 BLADES</b></div>';
}
if(!reduce&&window.matchMedia("(pointer:fine)").matches&&hero){
let raf=0,px=0,py=0;
hero.addEventListener("pointermove",e=>{
const r=hero.getBoundingClientRect();
px=((e.clientX-r.left)/r.width-.5);
py=((e.clientY-r.top)/r.height-.5);
if(raf)return;
raf=requestAnimationFrame(()=>{
root.style.setProperty("--nd-pointer-x",(px*7).toFixed(2)+"deg");
root.style.setProperty("--nd-pointer-y",(py*-6).toFixed(2)+"deg");
if(engine)engine.style.setProperty("--nd-engine-parallax",(px*13).toFixed(2)+"px");
raf=0;
});
},{passive:true});
hero.addEventListener("pointerleave",()=>{root.style.setProperty("--nd-pointer-x","0deg");root.style.setProperty("--nd-pointer-y","0deg");if(engine)engine.style.setProperty("--nd-engine-parallax","0px");},{passive:true});
}
if(!reduce){
document.querySelectorAll(".project-slide").forEach(card=>{
card.addEventListener("pointermove",e=>{
if(e.pointerType==="touch")return;
const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
card.style.setProperty("--nd-card-y",((x-.5)*-5).toFixed(2)+"deg");
card.style.setProperty("--nd-card-x",((y-.5)*5).toFixed(2)+"deg");
});
card.addEventListener("pointerleave",()=>{card.style.setProperty("--nd-card-y","0deg");card.style.setProperty("--nd-card-x","0deg");});
});
}
const media=document.querySelector(".hero-frame img");
if(media){media.addEventListener("error",()=>{const frame=media.closest(".hero-frame");if(frame)frame.classList.add("photo-unavailable");},{once:true});}
})();