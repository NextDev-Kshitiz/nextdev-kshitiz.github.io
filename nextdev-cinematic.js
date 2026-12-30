/* NEXTDEV / CINEMATIC SCROLL ENGINE — no libraries, static-first */
(() => {
  "use strict";
  if (window.__ND_CINEMATIC__) return;
  window.__ND_CINEMATIC__ = true;
  const $ = (s, p=document) => p.querySelector(s);
  const $$ = (s, p=document) => Array.from(p.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer:fine)").matches;
  const journey = $(".nd-journey");
  const scenes = [$(".nd-scene-one"), $(".nd-scene-two"), $(".nd-scene-three")];
  const clamp = (v,a=0,b=1) => Math.min(b,Math.max(a,v));
  const smooth = (a,b,v) => { const t=clamp((v-a)/(b-a)); return t*t*(3-2*t); };

  // Build the scroll story: arrival -> first portal -> inner system -> work reveal.
  let queued=false;
  function renderScroll(){
    const pageMax=Math.max(1,root.scrollHeight-innerHeight);
    root.style.setProperty("--page-progress",String(clamp(scrollY/pageMax)));
    if(journey && !reduce){
      const rect=journey.getBoundingClientRect();
      const range=Math.max(1,journey.offsetHeight-innerHeight);
      const p=clamp(-rect.top/range);
      root.style.setProperty("--journey",p.toFixed(4));
      const first=1-smooth(.12,.34,p);
      const second=smooth(.2,.36,p)*(1-smooth(.62,.77,p));
      const third=smooth(.64,.82,p);
      const values=[first,second,third];
      scenes.forEach((scene,i)=>{
        if(!scene)return;
        scene.style.opacity=String(values[i]);
        scene.style.transform=i===0
          ? "scale("+ (1+smooth(.08,.36,p)*.2) +") translate3d(0,"+(-smooth(.08,.34,p)*34)+"px,0)"
          : i===1
          ? "scale("+(0.88+smooth(.2,.38,p)*.12)+") translate3d(0,"+((1-smooth(.2,.38,p))*35)+"px,0)"
          : "translate3d(0,"+((1-smooth(.63,.84,p))*50)+"px,0)";
        scene.style.pointerEvents=values[i]>.4?"auto":"none";
      });
      const portal=$(".nd-tunnel");
      const inner=$(".nd-inner-window");
      if(portal) portal.style.setProperty("--portal-scale",(.55+smooth(.28,.66,p)*3.7).toFixed(3));
      if(inner){
        const ip=smooth(.48,.7,p);
        inner.style.setProperty("--inner-scale",(.55+ip*.65).toFixed(3));
        inner.style.setProperty("--inner-opacity",String(ip*(1-smooth(.82,.96,p))));
      }
      const progress=$(".nd-journey-progress span");
      if(progress)progress.style.transform="scaleY("+p+")";
      const line=$(".nd-scroll-line");
      if(line)line.style.setProperty("--journey",p);
    }
    queued=false;
  }
  function requestRender(){if(queued)return;queued=true;requestAnimationFrame(renderScroll);}
  addEventListener("scroll",requestRender,{passive:true});
  addEventListener("resize",requestRender,{passive:true});
  renderScroll();

  // Purposeful reveal for every content chapter, not just selected cards.
  if(!reduce && "IntersectionObserver" in window){
    const targets=$$(".section-kicker,.work-heading,.archive-bar,.archive-hint,.project-card,.archive-controls,.about-grid,.academy-grid,.nd-lab-head,.nd-lab-grid,.closing-section h2,.closing-section>p,.closing-link");
    targets.forEach(node=>node.classList.add("nd-cine-reveal"));
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("nd-revealed");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -5% 0px"});
    targets.forEach(node=>observer.observe(node));
  } else {
    $$(".project-card").forEach(node=>node.classList.add("nd-revealed"));
  }

  // Stagger project entrances and pointer-based depth; touch devices retain simple cards.
  const cards=$$(".project-card");
  cards.forEach((card,i)=>card.style.transitionDelay=(Math.min(i,5)*65)+"ms");
  if(fine && !reduce){
    cards.forEach(card=>{
      card.addEventListener("pointermove",e=>{
        const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        card.style.setProperty("--spot-x",(x*100)+"%");
        card.style.setProperty("--spot-y",(y*100)+"%");
        card.style.setProperty("--card-spot",".9");
        card.style.transform="perspective(1000px) rotateX("+((.5-y)*3.5)+"deg) rotateY("+((x-.5)*5)+"deg) translateY(-5px)";
      });
      card.addEventListener("pointerleave",()=>{
        card.style.setProperty("--card-spot","0");
        card.style.transform="";
      });
    });
    const cursor=document.createElement("div");
    cursor.className="nd-cursor";cursor.setAttribute("aria-hidden","true");document.body.append(cursor);
    let cx=0,cy=0,cq=false;
    addEventListener("pointermove",e=>{
      cx=e.clientX-14;cy=e.clientY-14;if(cq)return;cq=true;
      requestAnimationFrame(()=>{cursor.style.setProperty("--cx",cx+"px");cursor.style.setProperty("--cy",cy+"px");cursor.classList.add("is-on");cq=false;});
    },{passive:true});
    document.addEventListener("pointerover",e=>cursor.classList.toggle("is-link",!!e.target.closest("a,button")));
    document.addEventListener("pointerout",e=>{if(!e.relatedTarget)cursor.classList.remove("is-on");});
  }

  // Magnetic response for the primary controls; reduced to zero on pointer leave.
  if(fine && !reduce){
    $$(".nd-primary-link,.closing-link,.main-nav a").forEach(el=>{
      el.addEventListener("pointermove",e=>{
        const r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
        el.style.transform="translate3d("+(dx*.07)+"px,"+(dy*.1)+"px,0)";
      });
      el.addEventListener("pointerleave",()=>el.style.transform="");
    });
  }

  // Keep section navigation and native keyboard/anchor behavior intact.
  $$(".main-nav a").forEach(link=>{
    link.addEventListener("click",()=>{$$(".main-nav a").forEach(a=>a.removeAttribute("aria-current"));link.setAttribute("aria-current","location");});
  });
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)requestRender();});
})();