/* =========================================================
   ring.js: rotating 3D photo ring (no libraries)
   - rotates by itself
   - hover a photo: the ring slows to a stop and that photo expands
   - move the cursor away: it expands back and the ring rotates again
   - drag to spin it; on phones, tap a photo to expand it
   Configure it in js/content.js (window.SITE.ring).
   ========================================================= */
(function () {
  const cfg = window.SITE && window.SITE.ring;
  if (!cfg || !cfg.items || !cfg.items.length) return;

  const esc = (t = "") => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = cfg.items, n = items.length, step = 360 / n;

  /* ---- build the section ---- */
  const sec = document.createElement("section");
  sec.id = cfg.id || "ring"; sec.className = "dark ring-sec";
  sec.innerHTML = `
    <div class="ring-head"><h2>${esc(cfg.title || "")}</h2>${cfg.subtitle ? `<p>${esc(cfg.subtitle)}</p>` : ""}</div>
    <div class="ring-stage"><div class="ring">${items.map((it, i) => `
      <figure class="ring-card" style="--a:${i * step}deg">
        <img src="${esc(it.src)}" alt="${esc(it.alt || it.title || "")}" loading="lazy" draggable="false">
        ${it.title ? `<figcaption class="ring-cap"><strong>${esc(it.title)}</strong><span>${esc(it.subtitle || "")}</span></figcaption>` : ""}
      </figure>`).join("")}</div></div>
    <p class="ring-hint">Hover a photo to expand it · drag to spin</p>`;
  const before = cfg.before && document.getElementById(cfg.before);
  const anchor = document.getElementById("sections");
  if (before) before.parentNode.insertBefore(sec, before);
  else if (anchor) anchor.insertAdjacentElement("afterend", sec);
  else document.body.appendChild(sec);

  const stage = sec.querySelector(".ring-stage"), ring = sec.querySelector(".ring");
  const cards = [...sec.querySelectorAll(".ring-card")];

  /* ---- sizing: card size and ring radius adapt to the screen ---- */
  let R = 300;
  function size() {
    const cw = Math.min(cfg.cardWidth || 270, innerWidth * 0.43);
    const ch = cw / (cfg.aspectRatio || 1);
    R = (cw / 2) / Math.tan(Math.PI / n) * (cfg.gap || 1.12);
    R = Math.max(R, cw * 1.15);
    stage.style.setProperty("--cw", cw + "px"); stage.style.setProperty("--ch", ch + "px");
    stage.style.setProperty("--r", R + "px");
    cards.forEach(c => c.style.setProperty("--r", R + "px"));
    cards.forEach(c => c.style.setProperty("--cw", cw + "px"));
    cards.forEach(c => c.style.setProperty("--ch", ch + "px"));
  }
  size(); addEventListener("resize", size);

  /* ---- state ---- */
  const baseSpeed = reduce ? 0 : (cfg.speed ?? 14);        // degrees per second
  let angle = 0, vel = baseSpeed, hot = null, dragging = false, visible = false;
  let lastX = 0, dragVel = 0, lastT = 0;
  const tilt = cfg.tilt ?? -6;

  const setHot = card => {
    if (hot === card) return;
    if (hot) { hot.classList.remove("hot"); hot.style.setProperty("--face", "0deg"); }
    hot = card; if (hot) hot.classList.add("hot");
    ring.classList.toggle("has-hot", !!hot);
  };
  cards.forEach(card => {
    card.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && !dragging) setHot(card); });
    card.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && hot === card) setHot(null); });
    card.addEventListener("click", e => {                                   // phones: tap to expand / tap again to close
      if (e.pointerType === "mouse" || stage._moved) return;
      setHot(hot === card ? null : card);
    });
  });
  stage.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") setHot(null); });

  /* ---- drag to spin ---- */
  stage.addEventListener("pointerdown", e => {
    dragging = true; stage._moved = false; lastX = e.clientX; lastT = performance.now(); dragVel = 0;
    stage.classList.add("dragging"); stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX, now = performance.now(), dt = Math.max(1, now - lastT);
    if (Math.abs(dx) > 2) stage._moved = true;
    angle += dx * 0.32; dragVel = (dx * 0.32) / dt * 1000; lastX = e.clientX; lastT = now;
    if (stage._moved) setHot(null);
  });
  const endDrag = () => {
    if (!dragging) return; dragging = false; stage.classList.remove("dragging");
    vel = Math.max(-260, Math.min(260, dragVel));                          // keep the momentum, then ease back to cruising
    setTimeout(() => (stage._moved = false), 50);
  };
  stage.addEventListener("pointerup", endDrag); stage.addEventListener("pointercancel", endDrag);

  /* ---- animation loop (only runs while the ring is on screen) ---- */
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { prev = performance.now(); requestAnimationFrame(frame); } }, { rootMargin: "100px" }).observe(sec);
  let prev = performance.now();
  function frame(now) {
    if (!visible) return;
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    const target = (hot || dragging) ? 0 : baseSpeed;
    if (!dragging) {
      vel += (target - vel) * (1 - Math.pow(1 - 0.06, dt * 60));           // glide to a stop / back to speed
      angle += vel * dt;
    }
    ring.style.transform = `translateZ(${-R}px) rotateX(${tilt}deg) rotateY(${angle.toFixed(2)}deg)`;
    cards.forEach((c, i) => {
      const a = ((i * step + angle) % 360 + 360) % 360, cos = Math.cos(a * Math.PI / 180);
      const front = cos > 0.1;
      if (front) c.setAttribute("data-front", ""); else c.removeAttribute("data-front");
      c.style.setProperty("--shade", (0.05 + 0.55 * (1 - Math.max(0, cos))).toFixed(2));
      if (c === hot) c.style.setProperty("--face", (a > 180 ? 360 - a : -a).toFixed(1) + "deg");   // turn the hovered photo to face you
    });
    requestAnimationFrame(frame);
  }
})();
