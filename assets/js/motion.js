(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const targets = [...document.querySelectorAll(".card, .panel, .section-title")];
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  let observer, frame = 0;
  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")";
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  function setup() {
    if (observer) observer.disconnect();
    targets.forEach(el => { el.classList.remove("motion-ready", "in-view"); el.style.removeProperty("--delay"); });
    progress.remove();
    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
    if (preference.matches) return;
    document.body.append(progress);
    addEventListener("scroll", schedule, {passive:true});
    addEventListener("resize", schedule, {passive:true});
    update();
    if (!("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08});
    targets.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.style.setProperty("--delay", (i % 3) * 55 + "ms");
      el.classList.add("motion-ready");
      observer.observe(el);
    });
  }
  setup();
  preference.addEventListener("change", setup);
})();
