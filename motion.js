(()=>{"use strict";
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
if(reduce)return;
/* Contextual cursor: a restrained ring, never a replacement for the system cursor. */
if(fine){
 const cursor=document.createElement("div");cursor.className="cursor-orbit";cursor.setAttribute("aria-hidden","true");document.body.append(cursor);
 let x=-100,y=-100,cx=x,cy=y,raf=0,mode="";
 const move=e=>{x=e.clientX;y=e.clientY;if(!raf)raf=requestAnimationFrame(tick)};
 function tick(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cursor.style.transform="translate3d("+cx+"px,"+cy+"px,0) translate(-50%,-50%)";if(Math.abs(x-cx)+Math.abs(y-cy)>.15)raf=requestAnimationFrame(tick);else raf=0}
 const setMode=e=>{const el=e.target.closest("a,button,[role=button],.project");const next=el?(el.classList.contains("project")?"view":"link"):"";if(next!==mode){mode=next;cursor.dataset.mode=mode}};
 addEventListener("pointermove",move,{passive:true});document.addEventListener("pointerover",setMode,{passive:true});
 document.addEventListener("pointerout",e=>{if(!e.relatedTarget)cursor.dataset.mode=""},{passive:true});
 addEventListener("blur",()=>{cursor.style.opacity="0" });addEventListener("focus",()=>{cursor.style.opacity="1"});
}
/* Fine-grained image/card parallax. Uses transforms only and clears on exit. */
if(fine){
 document.querySelectorAll(".visual-frame,.credential-card").forEach(el=>{
  el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateX("+(-py*2.2)+"deg) rotateY("+(px*2.6)+"deg) translateY(-2px)"},{passive:true});
  el.addEventListener("pointerleave",()=>{el.style.transform=""},{passive:true});
 });
}
/* Section-aware navigation indicator. */
const sections=[...document.querySelectorAll("main section[id]")],links=[...document.querySelectorAll(".navlinks a[href*='#']")];
if("IntersectionObserver"in window&&sections.length&&links.length){
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const id="#"+entry.target.id;links.forEach(a=>a.classList.toggle("is-current",a.getAttribute("href").endsWith(id)))}),{rootMargin:"-35% 0px -55% 0px"});
 sections.forEach(section=>io.observe(section));
}
})();