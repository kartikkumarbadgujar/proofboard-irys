(() => {
  const progress = document.querySelector(".page-progress");
  const bar = document.querySelector("#scrollProgressBar");
  const topButton = document.querySelector("#backToTop");
  const navLinks = [...document.querySelectorAll(".nav-item[href^='#']")];
  const items = navLinks.map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) })).filter((item) => item.section);
  let queued = false;

  function updateScrollUI() {
    const doc = document.documentElement;
    const range = Math.max(1, doc.scrollHeight - window.innerHeight);
    const percent = Math.max(0, Math.min(100, (window.scrollY / range) * 100));
    if (bar) bar.style.width = `${percent}%`;
    if (progress) progress.setAttribute("aria-valuenow", String(Math.round(percent)));
    if (topButton) topButton.classList.toggle("visible", window.scrollY > 460);

    const marker = Math.min(170, window.innerHeight * .28);
    let current = items[0];
    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= marker) current = item;
      else break;
    }
    items.forEach(({ link, section }) => {
      const selected = current?.section === section;
      link.classList.toggle("is-current", selected);
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    queued = false;
  }

  function scheduleUpdate() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("load", scheduleUpdate, { once: true });
  if (topButton) topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    document.querySelector("#top")?.focus({ preventScroll: true });
  });
  updateScrollUI();
})();
