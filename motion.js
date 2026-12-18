(() => {
  const root = document.documentElement;
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (selector) => document.querySelector(selector);
  root.classList.add("motion-enhanced");
  root.dataset.motion = $("#motionIntensity")?.value || "hyper";

  const revealTargets = document.querySelectorAll(".stat-card,.config-section,.board-card,.flow-card,.live-run-grid > *,#proof .proof-card,.experiment-card,.history-card,.about-section");
  revealTargets.forEach((element) => element.classList.add("scroll-reveal", "spotlight"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest?.(".spotlight");
    if (!card || reduceQuery.matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }, { passive: true });

  window.addEventListener("proofboard:run-start", () => {
    document.body.classList.add("is-running");
    $("#runButton")?.classList.add("button-running");
  });
  window.addEventListener("proofboard:run-step", (event) => {
    document.querySelectorAll(".flow-step").forEach((step) => {
      step.classList.toggle("now-running", step.querySelector("b")?.textContent === event.detail?.role);
    });
  });
  window.addEventListener("proofboard:run-end", () => {
    document.body.classList.remove("is-running");
    $("#runButton")?.classList.remove("button-running");
    document.body.classList.add("run-celebrate");
    window.setTimeout(() => document.body.classList.remove("run-celebrate"), 1100);
  });
  window.addEventListener("proofboard:reset", () => {
    document.body.classList.remove("is-running", "run-celebrate");
    $("#runButton")?.classList.remove("button-running");
  });

  const canvas = $("#neuralCanvas");
  const context = canvas?.getContext("2d", { alpha: true });
  if (!canvas || !context || reduceQuery.matches) return;

  let width = 0, height = 0, pixelRatio = 1, points = [], frame = 0, running = true;
  const pointer = { x: -1000, y: -1000, active: false };
  const colors = ["70,145,135", "111,151,184", "196,155,95"];
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const amount = Math.max(36, Math.min(78, Math.round(width * height / 1350)));
    points = Array.from({ length: amount }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32,
      radius: .7 + Math.random() * 1.5, phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }
  function draw() {
    if (!running) return;
    context.clearRect(0, 0, width, height);
    const hyper = root.dataset.motion === "hyper";
    const speed = hyper ? 1.8 : root.dataset.motion === "cinematic" ? .58 : 1;
    const reach = Math.min(106, width * .28);
    const centerX = width * .5, centerY = height * .5;
    const t = performance.now() * .001;
    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      point.x += point.vx * speed;
      point.y += point.vy * speed;
      const dx = point.x - centerX, dy = point.y - centerY;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const pull = (hyper ? .0005 : .00022) * (1 + Math.sin(t * .7 + point.phase) * .5);
      point.vx -= (dx / dist) * pull;
      point.vy -= (dy / dist) * pull;
      if (pointer.active) {
        const px = point.x - pointer.x, py = point.y - pointer.y, pd = Math.hypot(px, py);
        if (pd < 90 && pd > 0) { point.vx += (px / pd) * .012; point.vy += (py / pd) * .012; }
      }
      point.vx *= .999; point.vy *= .999;
      if (point.x < -6) point.x = width + 6;
      if (point.x > width + 6) point.x = -6;
      if (point.y < -6) point.y = height + 6;
      if (point.y > height + 6) point.y = -6;
      for (let j = i + 1; j < points.length; j++) {
        const other = points[j], ddx = point.x - other.x, ddy = point.y - other.y;
        const distance = Math.hypot(ddx, ddy);
        if (distance < reach) {
          const alpha = (1 - distance / reach) * (hyper ? .22 : .13);
          context.strokeStyle = `rgba(${point.color},${alpha})`;
          context.lineWidth = .6;
          context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(other.x, other.y); context.stroke();
        }
      }
      const glow = .65 + .35 * Math.sin(t * 2.1 + point.phase);
      context.beginPath(); context.arc(point.x, point.y, point.radius * glow, 0, Math.PI * 2);
      context.fillStyle = `rgba(${point.color},${.32 + glow * .36})`;
      context.shadowColor = `rgba(${point.color},.35)`; context.shadowBlur = hyper ? 8 : 4; context.fill();
    }
    context.shadowBlur = 0;
    frame = requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener("resize", resize, { passive: true });
  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; pointer.active = true;
  }, { passive: true });
  canvas.addEventListener("pointerleave", () => { pointer.active = false; });
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); }
    else cancelAnimationFrame(frame);
  });
})();
