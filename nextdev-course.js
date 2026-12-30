/* NEXTDEV / FIELD NOTES — search, filters and locally saved lesson progress */
(() => {
  "use strict";
  if(!document.body.classList.contains("nd-learning-page")||window.__ND_COURSE_UI__)return;
  window.__ND_COURSE_UI__=true;
  const tracks=Array.from(document.querySelectorAll(".track"));
  const section=document.getElementById("tracks");
  if(!section||!tracks.length)return;
  const storageKey="nextdev-field-notes-completed-v1";
  let completed={};
  try{completed=JSON.parse(localStorage.getItem(storageKey)||"{}")||{};}catch(_){completed={};}
  const lessons=tracks.flatMap((track,ti)=>Array.from(track.querySelectorAll("details.lesson")).map((detail,li)=>({detail,id:"track-"+ti+"-lesson-"+li})));
  const progress=document.createElement("div");
  progress.className="nd-course-progress";
  progress.innerHTML='<span class="nd-course-progress-label">YOUR LEARNING LOG</span><strong data-count>0 / '+lessons.length+' LESSONS</strong><div class="nd-course-progress-track" role="progressbar" aria-label="Completed lessons" aria-valuemin="0" aria-valuemax="'+lessons.length+'" aria-valuenow="0"><span data-fill></span></div>';
  document.querySelector(".hero").append(progress);
  const tools=document.createElement("div");
  tools.className="nd-course-tools";
  tools.innerHTML='<input class="nd-course-search" type="search" placeholder="SEARCH FIELD NOTES…" aria-label="Search learning tracks"><div class="nd-course-filters" role="group" aria-label="Filter learning tracks"><button class="nd-course-filter" type="button" data-filter="all" aria-pressed="true">ALL</button><button class="nd-course-filter" type="button" data-filter="web" aria-pressed="false">WEB</button><button class="nd-course-filter" type="button" data-filter="logic" aria-pressed="false">LOGIC</button><button class="nd-course-filter" type="button" data-filter="ai" aria-pressed="false">AI</button><button class="nd-course-filter" type="button" data-filter="workflow" aria-pressed="false">TOOLS</button></div>';
  section.querySelector(".section-head").after(tools);
  const count=progress.querySelector("[data-count]"),fill=progress.querySelector("[data-fill]"),bar=progress.querySelector('[role="progressbar"]');
  function save(){try{localStorage.setItem(storageKey,JSON.stringify(completed));}catch(_){}}
  function updateProgress(){
    const done=lessons.filter(item=>completed[item.id]).length;
    count.textContent=done+" / "+lessons.length+" LESSONS";
    fill.style.width=(done/lessons.length*100)+"%";
    bar.setAttribute("aria-valuenow",String(done));
  }
  lessons.forEach(item=>{
    const button=document.createElement("button");
    button.type="button";button.className="nd-lesson-done";
    const sync=()=>{const done=Boolean(completed[item.id]);button.setAttribute("aria-pressed",String(done));button.textContent=done?"COMPLETED ✓":"MARK LESSON COMPLETE";};
    button.addEventListener("click",()=>{completed[item.id]=!completed[item.id];if(!completed[item.id])delete completed[item.id];save();sync();updateProgress();});
    item.detail.querySelector(".lesson-body").append(button);sync();
  });
  const search=tools.querySelector("input"),filters=Array.from(tools.querySelectorAll("[data-filter]"));
  let active="all";
  function applyFilters(){
    const q=search.value.trim().toLowerCase();let visible=0;
    tracks.forEach(track=>{
      const tag=(track.querySelector(".tag")?.textContent||"").toLowerCase();
      const category=active==="all"||(active==="web"&&tag.includes("web"))||(active==="logic"&&tag.includes("programming"))||(active==="ai"&&tag.includes("ai"))||(active==="workflow"&&tag.includes("workflow"));
      const show=category&&(!q||track.textContent.toLowerCase().includes(q));
      track.hidden=!show;if(show)visible++;
    });
    let empty=section.querySelector(".nd-empty-state");
    if(!visible&&!empty){empty=document.createElement("p");empty.className="nd-empty-state";empty.textContent="NO FIELD NOTES MATCH THAT SEARCH. TRY ANOTHER TERM.";section.querySelector(".track-grid").after(empty);}
    if(visible&&empty)empty.remove();
  }
  search.addEventListener("input",applyFilters);
  filters.forEach(button=>button.addEventListener("click",()=>{active=button.dataset.filter;filters.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));applyFilters();}));
  updateProgress();
})();
