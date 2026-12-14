(()=>{"use strict";
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
if(reduce)return;

/* Contextual cursor: a restrained ring, never a replacement for the system cursor. */
if(fine){
 const cursor=document.createElement("div");
 cursor.className="cursor-orbit";
 cursor.setAttribute("aria-hidden","true");
 document.body.append(cursor);
 let x=-100,y=-100,cx=x,cy=y,raf=0,mode="";
 const tick=()=>{
  cx+=(x-cx)*.2;cy+=(y-cy)*.2;
  cursor.style.transform="translate3d("+cx+"px,"+cy+"px,0) translate(-50%,-50%)";
  if(Math.abs(x-cx)+Math.abs(y-cy)>.15)raf=requestAnimationFrame(tick);
  else raf=0;
 };
 const move=e=>{x=e.clientX;y=e.clientY;if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)};
 const setMode=e=>{
  const el=e.target.closest("a,button,[role=button],.project");
  const next=el?(el.classList.contains("project")?"view":"link"):"";
  if(next!==mode){mode=next;cursor.dataset.mode=mode}
 };
 addEventListener("pointermove",move,{passive:true});
 document.addEventListener("pointerover",setMode,{passive:true});
 document.addEventListener("pointerout",e=>{if(!e.relatedTarget)cursor.dataset.mode=""},{passive:true});
 addEventListener("pointerleave",()=>{cursor.style.opacity="0"});
 addEventListener("pointerenter",()=>{cursor.style.opacity="1"});
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){cancelAnimationFrame(raf);raf=0}
  else if(Math.abs(x-cx)+Math.abs(y-cy)>.15&&!raf)raf=requestAnimationFrame(tick);
 });
}

/* Delegated, frame-coalesced card tilt. */
if(fine){
 let target=null,frame=0,px=0,py=0;
 const reset=()=>{
  if(target)target.style.transform="";
  target=null;
 };
 document.addEventListener("pointermove",e=>{
  const next=e.target.closest(".visual-frame,.credential-card");
  if(next!==target){reset();target=next}
  if(!target)return;
  const rect=target.getBoundingClientRect();
  px=((e.clientX-rect.left)/rect.width-.5)*2;
  py=((e.clientY-rect.top)/rect.height-.5)*2;
  if(!frame)frame=requestAnimationFrame(()=>{
   frame=0;
   if(target)target.style.transform="perspective(900px) rotateX("+(-py*2.2)+"deg) rotateY("+(px*2.6)+"deg) translateY(-2px)";
  });
 },{passive:true});
 document.addEventListener("pointerout",e=>{
  if(target&&!target.contains(e.relatedTarget)){
   reset();
   if(frame){cancelAnimationFrame(frame);frame=0}
  }
 },{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden){reset();if(frame){cancelAnimationFrame(frame);frame=0}}});
}

/* Section-aware navigation indicator. */
const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll(".navlinks a[href*='#']")];
if("IntersectionObserver"in window&&sections.length&&links.length){
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const id="#"+entry.target.id;
  links.forEach(a=>a.classList.toggle("is-current",a.getAttribute("href").endsWith(id)));
 }),{rootMargin:"-35% 0px -55% 0px"});
 sections.forEach(section=>io.observe(section));
}
})();