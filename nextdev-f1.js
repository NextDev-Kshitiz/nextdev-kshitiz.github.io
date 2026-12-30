/* NEXTDEV / REAL AIRCRAFT ENGINE AUDIO — explicit opt-in */
(() => {
"use strict";
const section=document.getElementById("f1-experience"),arm=document.getElementById("f1-audio-arm"),status=document.getElementById("f1-audio-status");
if(!section||!arm||!status)return;
const engine=new Audio("https://commons.wikimedia.org/wiki/Special:Redirect/file/Jet_airliner_overhead.ogg");
engine.preload="none";engine.loop=false;engine.volume=.28;
let armed=false,inside=false,failed=false;
const label=value=>{status.textContent=value;};
const play=async()=>{if(!armed||!inside||failed)return;try{engine.currentTime=0;await engine.play();label("ENGINE AUDIO / RUNNING");}catch(e){label("AUDIO BLOCKED / ENABLE AGAIN");}};
arm.addEventListener("click",async()=>{armed=!armed;arm.setAttribute("aria-pressed",String(armed));arm.innerHTML=armed?"ENGINE AUDIO ARMED <span>✓</span>":"ARM ENGINE AUDIO <span>↗</span>";if(!armed){engine.pause();engine.currentTime=0;label("ENGINE AUDIO / STANDBY");return;}label("ENGINE AUDIO / ARMED — ENTER THE SECTION");if(inside)await play();});
engine.addEventListener("ended",()=>label("ENGINE AUDIO / COMPLETE"));
engine.addEventListener("error",()=>{failed=true;label("ENGINE AUDIO / SOURCE UNAVAILABLE");});
if("IntersectionObserver"in window){new IntersectionObserver(entries=>entries.forEach(entry=>{inside=entry.isIntersecting;if(inside){if(armed&&engine.paused)play();}else if(!engine.paused){engine.pause();engine.currentTime=0;label(armed?"ENGINE AUDIO / ARMED":"ENGINE AUDIO / STANDBY");}}),{threshold:.28}).observe(section);}
let queued=false;
const update=()=>{const rect=section.getBoundingClientRect(),span=Math.max(1,rect.height-window.innerHeight),p=Math.max(0,Math.min(1,(window.innerHeight*.85-rect.top)/span));section.style.setProperty("--f1-progress",p.toFixed(4));const compact=window.matchMedia("(max-width:700px)").matches;section.style.setProperty("--f1-x",(p*(compact?90:230)).toFixed(2)+"px");section.style.setProperty("--f1-y",(p*(compact?-30:-70)).toFixed(2)+"px");section.style.setProperty("--f1-rotation",(-12+p*38).toFixed(2)+"deg");queued=false;};
const queue=()=>{if(queued)return;queued=true;requestAnimationFrame(update);};
window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue,{passive:true});update();
})();