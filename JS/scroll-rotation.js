(() => {
  const first = document.querySelector("#first");
  const image = first?.querySelector(".img");
  if (!image) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let angle = 0;
  let boost = 0;
  let lastScroll = window.scrollY;
  let lastScrollTime = performance.now();
  let lastFrameTime = 0;
  let frame = 0;
  let visible = first.getBoundingClientRect().bottom > 0;

  const animate = (time) => {
    const elapsed = lastFrameTime ? Math.min((time - lastFrameTime) / 1000, 0.05) : 0;
    lastFrameTime = time;
    angle = (angle + (12 + boost) * elapsed) % 360;
    boost *= Math.exp(-elapsed * 4);
    image.style.setProperty("--scroll-rotation", `${angle}deg`);
    frame = requestAnimationFrame(animate);
  };

  const syncAnimation = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrameTime = 0;
    boost = 0;
    lastScroll = window.scrollY;
    lastScrollTime = performance.now();
    if (visible && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(animate);
    }
  };

  window.addEventListener("scroll", () => {
    const now = performance.now();
    const elapsed = Math.max((now - lastScrollTime) / 1000, 0.016);
    const speed = Math.abs(window.scrollY - lastScroll) / elapsed;
    if (frame) boost = Math.min(540, Math.max(boost, speed * 0.35));
    lastScroll = window.scrollY;
    lastScrollTime = now;
  }, { passive: true });

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(first);
  document.addEventListener("visibilitychange", syncAnimation);
  reducedMotion.addEventListener("change", syncAnimation);
  syncAnimation();
})();
