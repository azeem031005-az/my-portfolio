/* =========================================================
   main.js builds the page from content.js and runs all animations.

   Smoothness notes:
   - Layout is measured once (and again on resize), never on every frame.
   - Every scroll-linked value eases toward its target (lerp), so motion
     glides instead of jumping with each scroll tick.
   - Only transform / opacity / clip-path are animated (GPU friendly).
   ========================================================= */
(function () {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (t = "") => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = n => String(n).padStart(2, "0");

  /* ---------- Templates ---------- */
  const vid = (src, cls = "") => `<video class="${cls}" data-src="${esc(src)}" muted loop playsinline preload="none"></video>`;

  const reelCard = item => `
    <figure class="reel" data-cursor="Sound">
      <div class="reel-box"><div class="reel-media wipe">${vid(item.video)}<span class="sound">Sound off</span></div></div>
      <figcaption><strong>${esc(item.name)}</strong><span>${esc(item.caption)}</span></figcaption>
    </figure>`;

  const slide = item => {
    const media = item.youtube
      ? `<img src="https://i.ytimg.com/vi/${esc(item.youtube)}/hqdefault.jpg" alt="" loading="lazy">
         <button class="yt-play" data-yt="${esc(item.youtube)}" aria-label="Play film"><span>▶</span></button>`
      : item.image
        ? `<img class="slide-photo-backdrop" src="${esc(item.image)}" alt="" aria-hidden="true" loading="lazy">
           <img class="slide-photo" src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">`
        : vid(item.video);
    return `<div class="slide"><div class="slide-media${item.image ? " photo-slide" : ""}">${media}</div>
      <div class="slide-meta"><strong>${esc(item.name)}</strong><span>${esc(item.caption)}</span></div></div>`;
  };

  let sectionNo = 0;
  const head = sec => {
    if (!sec.title) return "";
    sectionNo++;
    return `<div class="section-head fade"><span class="idx">${pad(sectionNo)}</span><h2>${esc(sec.title)}</h2>${sec.subtitle ? `<p>${esc(sec.subtitle)}</p>` : "<span></span>"}</div>`;
  };

  function renderSection(sec) {
    let body = "";
    if (sec.type === "reels") {
      body = (sec.lineIntro ? `<div class="line"></div>` : "") +
        `<div class="reels">${sec.items.map(reelCard).join("")}</div>`;
    } else if (sec.type === "carousel") {
      body = `<div class="carousel"><div class="carousel-scale"><div class="track">${sec.items.map(slide).join("")}</div></div>
        <div class="car-controls"><button class="car-btn prev" aria-label="Previous">‹</button>
        <div class="dots">${sec.items.map((_, i) => `<button aria-label="Film ${i + 1}"></button>`).join("")}</div>
        <button class="car-btn next" aria-label="Next">›</button></div></div>`;
    } else if (sec.type === "services") {
      body = `<div class="services"><ul>${sec.items.map((s, i) => {
        const o = typeof s === "string" ? { name: s } : s;
        return `<li><span class="num">${pad(i + 1)}</span><span class="svc">${esc(o.name)}</span><span class="svc-note">${esc(o.note || "")}</span></li>`;
      }).join("")}</ul></div>`;
    }
    const orbs = sec.orbs ? `<div class="orbs" aria-hidden="true">${"<span></span>".repeat(6)}</div>` : "";
    const cls = [sec.theme === "light" ? "light" : "dark", sec.orbs ? "has-orbs" : ""].join(" ");
    return `<section id="${esc(sec.id)}" class="${cls}">${orbs}${head(sec)}${body}</section>`;
  }

  /* ---------- Fill the page ---------- */
  document.title = `${S.name} | Portfolio`;
  $("#logo").textContent = S.brand;
  $("#heroImg").src = S.hero.image; $("#heroImg").alt = S.name;
  $("#heroCaption").textContent = S.hero.caption || "";
  $("#heroLabel").textContent = S.hero.label || "About";
  $("#heroHeadline").textContent = S.hero.headline;
  $("#heroBio").innerHTML = S.hero.bio.split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(" ");
  $("#showreelTitle").textContent = S.showreel.title;
  $("#showreelSub").textContent = S.showreel.subtitle;
  $("#showreelMedia").innerHTML = S.showreel.youtube
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(S.showreel.youtube)}?autoplay=1&mute=1&playsinline=1&rel=0"
       allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Showreel"></iframe>`
    : vid(S.showreel.video);
  $("#sections").innerHTML = S.sections.map(renderSection).join("");
  $("#outroImg").src = S.outro.image;
  $("#outroLine").textContent = S.outro.line;
  $("#outroContact").innerHTML = [S.email, S.instagramHandle, S.phone].filter(Boolean).map(esc).join("<br>");
  $("#mailLink").href = `mailto:${S.email}`;
  $("#igLink").href = S.instagram;
  $("#footerName").textContent = S.name;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const target = $(a.getAttribute("href"));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { duration: 1.6 }); }
    }));
  }
  const scrollY = () => window.scrollY;   // Lenis drives the real scroll position, so this is always accurate

  /* ---------- Videos: load + play only near the screen ---------- */
  const videoObs = new IntersectionObserver(entries => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
      else if (!v.paused) v.pause();
    });
  }, { rootMargin: "400px 0px" });
  $$("video[data-src]").forEach(v => videoObs.observe(v));

  /* ---------- Reveal on enter: fade-ups and wipes ---------- */
  $$(".reels").forEach(grid => $$(".reel-media", grid).forEach((m, i) => m.style.setProperty("--d", [0.12, 0, 0.24][i % 3] + "s")));
  const revealObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".fade, .reel").forEach(el => revealObs.observe(el));

  /* ---------- Reel: click for sound ---------- */
  $$(".reel").forEach(card => {
    const v = $("video", card), label = $(".sound", card);
    card.addEventListener("click", () => {
      const turnOn = v.muted;
      $$(".reel").forEach(c => { $("video", c).muted = true; $(".sound", c).textContent = "Sound off"; });
      v.muted = !turnOn; label.textContent = turnOn ? "Sound on" : "Sound off";
      if (turnOn) v.play().catch(() => {});
    });
  });

  /* ---------- Carousel ---------- */
  $$(".carousel").forEach(car => {
    const track = $(".track", car), dots = $$(".dots button", car);
    const go = i => track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
    const current = () => Math.round(track.scrollLeft / track.clientWidth);
    $(".prev", car).onclick = () => go(Math.max(0, current() - 1));
    $(".next", car).onclick = () => go(Math.min(dots.length - 1, current() + 1));
    dots.forEach((d, i) => (d.onclick = () => go(i)));
    const mark = () => dots.forEach((d, i) => d.classList.toggle("on", i === current()));
    track.addEventListener("scroll", mark, { passive: true }); mark();
  });
  document.addEventListener("click", e => {
    const btn = e.target.closest(".yt-play");
    if (!btn) return;
    btn.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0"
      allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Film"></iframe>`;
  });

  /* =========================================================
     SCROLL ANIMATION ENGINE
     Each animated thing has a target value (from scroll position)
     and a current value that eases toward it every frame.
     ========================================================= */
  const docTop = el => { let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; };
  const anims = [];                      // { measure(), target(sy, vh), apply(v), cur, ease }
  const add = a => { a.cur = null; anims.push(a); };

  // 1. Panning photos (hero + outro): tall image glides up, caption fades in at the end
  $$("[data-pan]").forEach(sec => {
    const img = $(".pan-img", sec), sticky = $(".pan-sticky", sec), spacer = $(".pan-spacer", sec);
    let top = 0, travel = 1, extra = 0;
    add({
      ease: 0.12,
      measure() { top = docTop(sec); travel = spacer.offsetHeight; extra = Math.max(0, img.offsetHeight * 1.06 - sticky.offsetHeight); },
      target: sy => clamp((sy - top) / travel),
      apply(p) {
        img.style.transform = `translate3d(0, ${(-extra * p).toFixed(2)}px, 0) scale(${(1.06 - 0.06 * p).toFixed(4)})`;
        const c = clamp((p - 0.7) / 0.25);
        sec.style.setProperty("--cap", c.toFixed(3));
      }
    });
  });

  // 2. Bio words fill with colour one by one
  (() => {
    const bio = $("#heroBio"), words = $$(".w", bio);
    let top = 0, h = 1, lastLit = -1;
    add({
      ease: 0.2,
      measure() { top = docTop(bio); h = bio.offsetHeight; },
      target: (sy, vh) => clamp((sy + vh * 0.85 - top) / (h + vh * 0.35)),
      apply(p) {
        const lit = Math.round(p * words.length);
        if (lit === lastLit) return;
        words.forEach((w, i) => w.classList.toggle("on", i < lit));
        lastLit = lit;
      }
    });
  })();

  if (!reduceMotion) {
    // 3. Showreel + wedding carousel grow to full size
    [[$(".grow-inner"), 0.6], ...$$(".carousel-scale").map(el => [el, 0.82])].forEach(([el, min]) => {
      if (!el) return;
      const ref = el.parentElement; let top = 0;
      add({
        ease: 0.1,
        measure() { top = docTop(ref); },
        target: (sy, vh) => min + (1 - min) * clamp((sy + vh - top) / (vh * 0.85)),
        apply(s) { el.style.transform = `scale(${s.toFixed(4)})`; }
      });
    });

    // 4. Reel columns drift at different speeds (parallax)
    $$(".reels").forEach(grid => {
      const cards = $$(".reel", grid); let top = 0, h = 0, cols = 3;
      add({
        ease: 0.09,
        measure() { top = docTop(grid); h = grid.offsetHeight; cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length; },
        target: (sy, vh) => clamp((top + h / 2 - sy - vh / 2) / vh, -1.5, 1.5),
        apply(g) {
          const speeds = cols >= 3 ? [55, -35, 75] : cols === 2 ? [30, -30] : [0];
          cards.forEach((c, i) => { c.style.transform = `translate3d(0, ${(g * speeds[i % cols]).toFixed(2)}px, 0)`; });
        }
      });
    });
  }

  // 5. Thin colour line expands across
  $$(".line").forEach(l => {
    let top = 0;
    add({
      ease: 0.1,
      measure() { top = docTop(l); },
      target: (sy, vh) => clamp((sy + vh * 0.95 - top) / (vh * 0.5)),
      apply(p) { l.style.transform = `scaleX(${p.toFixed(4)})`; }
    });
  });

  // 6. Services: rows away from the screen centre soften and blur
  $$(".services li").forEach(li => {
    let top = 0, h = 0;
    add({
      ease: 0.14,
      measure() { top = docTop(li); h = li.offsetHeight; },
      target: (sy, vh) => clamp((Math.abs(top + h / 2 - sy - vh / 2) / (vh / 2) - 0.45) / 0.55),
      apply(k) {
        li.style.filter = k > 0.01 ? `blur(${(k * 5).toFixed(2)}px)` : "none";
        li.style.opacity = (1 - k * 0.6).toFixed(3);
      }
    });
  });

  // Measure layout now, after images load, and whenever the page size changes
  let vh = innerHeight;
  const measureAll = () => { vh = innerHeight; anims.forEach(a => a.measure()); };
  measureAll();
  addEventListener("resize", measureAll);
  addEventListener("load", measureAll);
  if ("ResizeObserver" in window) new ResizeObserver(measureAll).observe(document.body);

  /* ---------- One frame loop drives everything ---------- */
  const cursor = $(".cursor"), cursorLabel = $(".cursor-label");
  const hasHover = matchMedia("(hover: hover)").matches;
  let mx = -100, my = -100, cx = -100, cy = -100, last = performance.now();
  if (hasHover) {
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY; cursor.style.opacity = 1;
      const hot = e.target.closest("[data-cursor], a, button, .services li");
      cursor.classList.toggle("big", !!hot);
      cursorLabel.textContent = hot && hot.dataset.cursor ? hot.dataset.cursor : "";
    });
    document.addEventListener("mouseleave", () => (cursor.style.opacity = 0));
  }

  function frame(now) {
    const dt = Math.min(64, now - last); last = now;
    const k = f => 1 - Math.pow(1 - f, dt / 16.67);        // same feel at 60 Hz or 120 Hz
    if (lenis) lenis.raf(now);
    const sy = scrollY();

    for (const a of anims) {
      const t = a.target(sy, vh);
      if (a.cur === null || reduceMotion) a.cur = t;
      else if (Math.abs(t - a.cur) > 0.0002) a.cur += (t - a.cur) * k(a.ease);
      else if (a.cur === a.last) continue;                   // settled: skip DOM writes
      a.apply(a.cur); a.last = a.cur;
    }

    if (hasHover) {
      cx += (mx - cx) * k(0.2); cy += (my - cy) * k(0.2);
      cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* =========================================================
     CONTACT FORM: emails every submission to S.email
     - Default: FormSubmit.co (no account; confirm once by email)
     - Optional: Formspree, if formspreeId is filled in
     ========================================================= */
  const form = $("#contactForm"), status = $("#formStatus"), btn = $(".btn", form);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get("_honey")) return;                          // bot filled the hidden trap
    data.delete("_honey");

    const usingFormspree = S.formspreeId && S.formspreeId !== "YOUR_ID";

    if (!usingFormspree) {
      const subject = `New project enquiry from ${data.get("name")}`;
      const setHidden = (name, value) => {
        let input = form.querySelector(`input[type="hidden"][name="${name}"]`);
        if (!input) {
          input = document.createElement("input");
          input.type = "hidden";
          input.name = name;
          form.append(input);
        }
        input.value = value;
      };
      setHidden("_subject", subject);
      setHidden("_template", "table");
      setHidden("_captcha", "false");
      form.action = `https://formsubmit.co/${encodeURIComponent(S.formEndpoint || S.email)}`;
      form.method = "POST";
      form.target = "_blank";
      btn.textContent = "Opening…";
      btn.disabled = true;
      status.textContent = "Check the new tab for submission confirmation. First-time use requires email activation.";
      form.submit();
      btn.textContent = "Send it";
      btn.disabled = false;
      return;
    }

    const endpoint = `https://formspree.io/f/${S.formspreeId}`;
    data.append("_subject", `New project enquiry from ${data.get("name")}`);
    data.append("_replyto", data.get("email"));

    btn.disabled = true; btn.textContent = "Sending…"; status.textContent = "";
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({}));
      const ok = res.ok && json.success !== "false" && json.success !== false;
      if (ok) {
        form.reset(); btn.textContent = "Sent ✓";
        status.textContent = "Thanks! I'll get back to you soon.";
        setTimeout(() => { btn.textContent = "Send it"; btn.disabled = false; }, 4000);
        return;
      }
      if (/activat/i.test(json.message || "")) {
        btn.textContent = "Send it"; btn.disabled = false;
        status.textContent = "Almost there: the site owner needs to activate this form from their email (one time only).";
        return;
      }
      throw new Error(json.message || "failed");
    } catch {
      btn.textContent = "Send it"; btn.disabled = false;
      status.innerHTML = `Couldn't send right now. Please email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>.`;
    }
  });
})();
