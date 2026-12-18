(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const targets = [...document.querySelectorAll(".card, .panel, .section-title")];
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden","true");
  let observer, frame=0;
  const links=[...document.querySelectorAll(".navlinks a")];
  function update() {
    frame=0;
    const max=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform="scaleX("+(max>0?Math.min(1,scrollY/max):0)+")";
    const sections=[...document.querySelectorAll("main section[id]")];
    let current=null;
    for(const section of sections) if(section.getBoundingClientRect().top<=110) current=section.id;
    links.forEach(link=>{
      const hash=new URL(link.href).hash;
      const active=sections.length ? hash==="#"+current : location.pathname.includes("/projects/") && hash==="#projects";
      if(active) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  }
  const schedule=()=>{if(!frame) frame=requestAnimationFrame(update)};
  function setup() {
    if(observer) observer.disconnect();
    targets.forEach(el=>{el.classList.remove("motion-ready","in-view");el.style.removeProperty("--delay")});
    progress.remove();
    removeEventListener("scroll",schedule);
    removeEventListener("resize",schedule);
    if(!preference.matches) document.body.append(progress);
    addEventListener("scroll",schedule,{passive:true});
    addEventListener("resize",schedule,{passive:true});
    update();
    if(preference.matches || !("IntersectionObserver" in window)) return;
    observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.08});
    targets.forEach((el,i)=>{
      if(el.getBoundingClientRect().top<innerHeight) return;
      el.style.setProperty("--delay",(i%3)*35+"ms");
      el.classList.add("motion-ready");
      observer.observe(el);
    });
  }
  setup();
  preference.addEventListener("change",setup);

  if(!("HTMLDialogElement" in window)) return;
  const dialog=document.createElement("dialog");
  dialog.className="zoom-dialog";
  const close=document.createElement("button");
  close.type="button";
  const image=document.createElement("img");
  dialog.append(close,image);
  document.body.append(dialog);
  let trigger=null;
  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog) dialog.close()});
  dialog.addEventListener("close",()=>{if(trigger) trigger.focus();image.removeAttribute("src")});
  [...document.querySelectorAll("a[data-zoom]"), ...[...document.querySelectorAll("a")].filter(a=>!a.hasAttribute("data-zoom") && a.querySelector("img.gallery-img"))].forEach(link=>{
    link.addEventListener("click",e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
      e.preventDefault();
      trigger=link;
      close.textContent=document.documentElement.lang==="pl"?"Zamknij":"Close";
      image.alt=link.querySelector("img")?.alt||"";
      image.src=link.href;
      dialog.showModal();
    });
  });
})();
