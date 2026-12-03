(() => {
  const hint = document.querySelector("#first .scroll-hint");
  if (!hint) return;

  const updateHint = () => {
    hint.style.opacity = Math.max(0, Math.min(1, 1 - window.scrollY / 160));
  };

  window.addEventListener("scroll", updateHint, { passive: true });
  window.addEventListener("pageshow", updateHint);
  updateHint();
})();
