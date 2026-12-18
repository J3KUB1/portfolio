(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches) return;
  const canvas = document.createElement("canvas");
  canvas.className = "ambient-field";
  canvas.setAttribute("aria-hidden","true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) { canvas.remove(); return; }
  let w=0,h=0,nodes=[],frame=0,last=0;
  function resize() {
    w=innerWidth; h=innerHeight;
    const ratio=Math.min(devicePixelRatio || 1,1.5);
    canvas.width=w*ratio; canvas.height=h*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    nodes=Array.from({length:Math.min(38,Math.max(12,Math.floor(w/35)))},()=>({
      x:Math.random()*w,y:Math.random()*h,dx:(Math.random()-.5)*.22,dy:(Math.random()-.5)*.22
    }));
  }
  function draw(t) {
    frame=0;
    if(document.hidden || preference.matches) return;
    frame=requestAnimationFrame(draw);
    if(t-last<40) return;
    last=t; ctx.clearRect(0,0,w,h);
    nodes.forEach((a,i)=>{
      a.x=(a.x+a.dx+w)%w; a.y=(a.y+a.dy+h)%h;
      ctx.fillStyle="rgba(169,185,255,.35)";
      ctx.beginPath(); ctx.arc(a.x,a.y,1.3,0,Math.PI*2); ctx.fill();
      for(let j=i+1;j<nodes.length;j++){
        const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d>145) continue;
        ctx.strokeStyle="rgba(169,185,255,"+(.15*(1-d/145))+")";
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    });
  }
  function resume(){ if(!frame && !document.hidden && !preference.matches) frame=requestAnimationFrame(draw); }
  function stop(){ cancelAnimationFrame(frame);frame=0;ctx.clearRect(0,0,w,h); }
  addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>document.hidden?stop():resume());
  preference.addEventListener("change",()=>preference.matches?stop():resume());
  resize();resume();
})();
