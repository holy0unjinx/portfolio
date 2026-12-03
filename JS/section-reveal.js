(() => {
  if (!("IntersectionObserver" in window)) return;
  const elements = document.querySelectorAll(
    "#second > header, #second > main, #second .footer-reveal",
  );
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2, rootMargin: "0px 0px -64px 0px" });

  for (const element of elements) {
    element.classList.add("reveal-ready");
    observer.observe(element);
  }
})();
