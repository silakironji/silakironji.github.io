(function () {
  const nav = document.getElementById("nav");
  const hero = document.querySelector(".hero");
  // Lock each hidden part of the wordmark to its real width so the collapse animates smoothly
  const parts = nav.querySelectorAll(".mk-r");
  const sizeMark = () => parts.forEach(el => { el.style.maxWidth = "none"; el.style.maxWidth = el.scrollWidth + "px"; });
  sizeMark(); addEventListener("resize", sizeMark);
  if (document.fonts) document.fonts.ready.then(sizeMark);
  const onScroll = () => {
    nav.classList.toggle("solid", !hero || window.scrollY > window.innerHeight * 0.6);
    nav.classList.toggle("compact", window.scrollY > 60);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const btn = document.querySelector(".menu-btn"), mm = document.getElementById("mobile-menu");
  const setMenu = open => { mm.hidden = !open; btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Close" : "Menu"; document.body.classList.toggle("menu-open", open); };
  btn.addEventListener("click", () => setMenu(mm.hidden));
  mm.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  const yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
})();

// Count-up numbers (bio page)
(function () {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = (el, v) => (el.dataset.prefix || "") + v + (el.dataset.suffix || "");
  const run = el => {
    const to = +el.dataset.count, dur = 1600, t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(el, Math.round(to * e)); if (p < 1) requestAnimationFrame(tick); };
    reduce ? (el.textContent = fmt(el, to)) : requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .4 });
  els.forEach(el => io.observe(el));
})();

// Crossfade slideshows (bio backstory cards)
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".slides").forEach((fig, k) => {
    const imgs = [...fig.querySelectorAll("img")];
    let i = 0; imgs[0].classList.add("on");
    if (reduce || imgs.length < 2) return;
    setTimeout(() => setInterval(() => {
      imgs[i].classList.remove("on"); i = (i + 1) % imgs.length; imgs[i].classList.add("on");
    }, 4000), k * 1300);
  });
})();
