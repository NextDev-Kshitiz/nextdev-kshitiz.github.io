(() => {
"use strict";
const track=document.getElementById("project-track");
if(!track)return;
const cards=[...track.querySelectorAll(".project-card")];
const art=document.querySelector(".intro-art");
if(art && !matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(hover: hover) and (pointer: fine)").matches){
 const tilt=2.2;
 art.addEventListener("pointermove",e=>{
  const rect=art.getBoundingClientRect();
  const x=(e.clientX-rect.left)/rect.width-.5;
  const y=(e.clientY-rect.top)/rect.height-.5;
  art.style.setProperty("--nd-tilt-x",(x*tilt).toFixed(2)+"deg");
  art.style.setProperty("--nd-tilt-y",(-y*tilt).toFixed(2)+"deg");
 });
 art.addEventListener("pointerleave",()=>{
  art.style.setProperty("--nd-tilt-x","0deg");
  art.style.setProperty("--nd-tilt-y","0deg");
 });
}
const viewButtons=[...document.querySelectorAll(".view-switch button[data-view]")];
const assetCount=document.getElementById("asset-count");
const sessionTime=document.getElementById("session-time");
const interactionCount=document.getElementById("interaction-count");
const viewLabel=document.getElementById("view-label");
const started=performance.now();
let interactions=0,view="carousel",drag=null,lastFocused=null;
assetCount.textContent=String(cards.length).padStart(2,"0")+" / "+String(cards.length).padStart(2,"0");
function count(){interactions++;interactionCount.textContent=String(interactions).padStart(3,"0")}
function setView(next){
 if(!["carousel","grid","stack","index"].includes(next))return;
 view=next;track.dataset.view=next;track.scrollLeft=0;
 viewButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===next)));
 viewLabel.textContent="VIEW 0"+(["carousel","grid","stack","index"].indexOf(next)+1)+" — "+next.toUpperCase();
 count();
}
viewButtons.forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
function tick(){
 const total=Math.floor((performance.now()-started)/1000);
 sessionTime.textContent=String(Math.floor(total/60)).padStart(2,"0")+":"+String(total%60).padStart(2,"0");
}
tick();window.setInterval(tick,1000);
track.addEventListener("pointerdown",e=>{
 if(view!=="carousel"||e.pointerType!=="mouse"||e.button!==0||e.target.closest("button,a"))return;
 drag={x:e.clientX,left:track.scrollLeft};track.classList.add("is-dragging");
});
window.addEventListener("pointermove",e=>{if(drag)track.scrollLeft=drag.left-(e.clientX-drag.x)});
window.addEventListener("pointerup",()=>{if(drag){drag=null;track.classList.remove("is-dragging")}});
track.addEventListener("click",e=>{
 const button=e.target.closest(".detail-button");
 if(!button)return;
 const card=button.closest(".project-card");
 if(!card)return;
 openDetails(card,button);
});
function move(direction){
 if(view!=="carousel"){setView("carousel");return}
 const amount=Math.max(300,track.clientWidth*.78);
 track.scrollBy({left:direction*amount,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});count();
}
document.getElementById("previous-project").addEventListener("click",()=>move(-1));
document.getElementById("next-project").addEventListener("click",()=>move(1));
const modal=document.getElementById("project-modal"),panel=modal.querySelector(".modal-panel");
const closeButtons=modal.querySelectorAll("[data-modal-close]");
const title=document.getElementById("modal-title"),category=document.getElementById("modal-category");
const description=document.getElementById("modal-description"),role=document.getElementById("modal-role");
const status=document.getElementById("modal-status"),link=document.getElementById("modal-link");
function openDetails(card,trigger){
 lastFocused=trigger;category.textContent=card.dataset.category+" / PROJECT "+card.dataset.number;
 title.textContent=card.dataset.title;description.textContent=card.dataset.description;
 role.textContent=card.dataset.role;status.textContent=card.dataset.status;
 const href=card.dataset.link;
 if(href){link.href=href;link.hidden=false;link.textContent=href.endsWith(".html")?"OPEN PROJECT ↗":"VIEW PROJECT SOURCE ↗"}
 else{link.hidden=true;link.removeAttribute("href")}
 modal.hidden=false;modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 panel.querySelector(".modal-close").focus();count();
}
function closeModal(){
 if(modal.hidden)return;
 modal.hidden=true;modal.setAttribute("aria-hidden","true");document.body.style.overflow="";
 if(lastFocused)lastFocused.focus();
}
closeButtons.forEach(b=>b.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&!modal.hidden)closeModal();
 if(e.key==="ArrowRight"&&view==="carousel"&&modal.hidden)move(1);
 if(e.key==="ArrowLeft"&&view==="carousel"&&modal.hidden)move(-1);
});
})();