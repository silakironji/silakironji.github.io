/*
  THE FEED: every article, press mention and talk lives here.
  To add one, copy a block, fill it in, and put the picture in assets/img/.
  Order doesn't matter: the site sorts by date (newest first).
  The home page shows the 3 newest; feed.html shows everything.

  type: "Article" | "Press" | "Talk" | "Video" | "Podcast"
  video (optional): a YouTube id. The card then shows a play button and opens the video.
  start (optional): second to start the video at.
  imgPos (optional): which part of the picture to keep when cropped, e.g. "30% 40%".
  clip (optional): a short silent .mp4 that loops on the card instead of the still picture.
*/
window.FEED = [
  {
    date: "2026-05-27",
    type: "Press",
    source: "The Next Africa",
    title: "12 startups, 4 countries: Intelli selected for the inaugural Scale Velocity Lab cohort",
    url: "https://magazine.thenextafrica.com/12-startups-4-countries-east-africas-new-scale-up-founders-enter-high-stakes-growth-arena/",
    img: "assets/img/africa-week-2025.jpg",
    imgPos: "50% 30%"
  },
  {
    date: "2026-05-12",
    type: "Press",
    source: "We Are Tech Africa",
    title: "Sila Kironji builds hybrid AI platform for customer support operations",
    url: "https://www.wearetech.africa/en/fils-uk/news/tech/sila-kironji-builds-hybrid-ai-platform-for-customer-support-operations",
    img: "assets/img/sila.jpg"
  },
  {
    date: "2024-08-16",
    type: "Press",
    source: "The Innovation Spark",
    title: "MEST Africa backs 3 new startups from the 2024 Entrepreneurs-in-Training cohort, including Intelli",
    url: "https://theinnovationspark.com/2024/08/16/mest-africa-backs-3-new-startups-from-the-2024-entrepreneurs-in-training-cohort/",
    img: "assets/img/mest.jpg"
  },
  {
    date: "2018-08-15",
    type: "News",
    source: "Shenyang Aerospace University",
    title: "Selected for the Shenyang Machine Tool (SMTCL) international student internship",
    url: "https://en.sau.edu.cn/info/1040/1066.htm",
    img: "assets/img/smtcl.jpg"
  },
  {
    date: "2023-06-28",
    type: "Article",
    source: "Hotspot Aerial",
    title: "Droni: unleashing the power of drones and AI for youthful STEAM exploration",
    url: "https://www.hotspotaerial.com/blogs/post/droni-unleashing-the-power-of-drones-and-ai-for-youthful-steam-exploration",
    img: "assets/img/stem.jpg"
  },
  {
    date: "2023-02-09",
    type: "Article",
    source: "Skydio",
    title: "Skydio 2+ for wildlife conservation: the Naretunoi wildlife count",
    url: "https://www.skydio.com/blog/skydio-2-for-wildlife-conservation-the-naretunoi-wildlife-count",
    img: "assets/img/skydio-rangers.jpg"
  },
  {
    date: "2022-11-25",
    type: "Article",
    source: "Hotspot Aerial",
    title: "Drone technology and AI: practicalizing larval source management",
    url: "https://www.hotspotaerial.com/blogs/post/Drone-technology-and-AI-Practicalizing-Larval-Source-Management",
    img: "assets/img/lsm-detections.jpg"
  },
  {
    date: "2022-04-11",
    type: "Article",
    source: "Flying Labs",
    title: "ReleaseLabs in action in Kenya during the International Day of Forests",
    url: "https://blog.flyinglabs.org/2022/04/11/releaselabs-in-action-in-kenya-during-the-international-day-of-forests/",
    img: "assets/img/releaselabs-seeder.jpg"
  },
  {
    date: "2022-04-06",
    type: "Press",
    source: "Daily Nation",
    title: "Old meets the new as drones replenish forests",
    url: "https://nation.africa/kenya/health/old-meets-the-new-as-drones-replenish-forests-3772452",
    img: "assets/img/nation-seeder.jpg"
  },
  {
    date: "2022-03-11",
    type: "Press",
    source: "TalkAfrica",
    title: "Biodiversity: seed-planting drone to enhance reforestation efforts launched",
    url: "https://www.talkafrica.co.ke/biodiversity-seed-planting-drone-to-enhance-reforestation-efforts-launched/",
    img: "assets/img/seeder-video-sila.jpg",
    imgPos: "32% 35%",       // keep Sila in frame when the card crops the picture
    video: "K4LV3cQdnZQ",  // YouTube id: card plays this video; the article link sits under it
    start: 18,              // seconds: opens on the part where Sila is on camera
    clip: "assets/video/seeder-sila.mp4"   // short silent loop shown on the card (0:17–0:20)
  }
];

/* ---------- rendering (no need to edit below) ---------- */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  const items = window.FEED.slice().sort((a, b) => b.date.localeCompare(a.date));

  const card = (p, cls) => `
    <a class="post ${cls || ""}${p.img ? "" : " post-text"} reveal" href="${esc(p.url)}" target="_blank" rel="noopener" data-type="${esc(p.type)}"${p.video ? ` data-video="${esc(p.video)}" data-start="${+p.start || 0}" aria-label="Play video: ${esc(p.title)}"` : ""}>
      ${p.clip ? `<video class="post-clip" src="${esc(p.clip)}" poster="${esc(p.img)}" muted loop playsinline preload="metadata"${p.imgPos ? ` style="object-position:${esc(p.imgPos)}"` : ""}></video>` : p.img ? `<img src="${esc(p.img)}"${p.imgPos ? ` style="object-position:${esc(p.imgPos)}"` : ""} alt="" loading="lazy">` : `<span class="post-src" aria-hidden="true">${esc(p.source)}</span>`}
      <span class="tag">${esc(p.type)} · ${esc(p.source)}</span>
      <div class="post-foot">
        <h3>${esc(p.title)}</h3>
        <span class="mono post-date">${fmt(p.date)}</span>
      </div>
      <span class="arrow" aria-hidden="true">${p.video ? "▶" : "↗"}</span>
      ${p.video ? '<span class="play" aria-hidden="true">▶</span>' : ""}
    </a>`;

  // Play card clips only while on screen (and never for reduced-motion users)
  const startClips = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target; if (e.isIntersecting) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
    }), { threshold: .25 });
    document.querySelectorAll("video.post-clip").forEach(v => io.observe(v));
  };

  // Video lightbox
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-video]"); if (!a) return;
    e.preventDefault();
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = `<div class="lb-inner"><button class="lb-close" aria-label="Close video">Close ✕</button>
      <div class="lb-frame"><iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0&start=${a.dataset.start || 0}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <a class="lb-link" href="${a.href}" target="_blank" rel="noopener">Read the article ↗</a></div>`;
    const close = () => { box.remove(); document.body.classList.remove("menu-open"); removeEventListener("keydown", esc2); };
    const esc2 = ev => { if (ev.key === "Escape") close(); };
    box.addEventListener("click", ev => { if (ev.target === box || ev.target.closest(".lb-close")) close(); });
    addEventListener("keydown", esc2);
    document.body.appendChild(box); document.body.classList.add("menu-open");
    box.querySelector(".lb-close").focus();
  });

  // Home: featured trio
  const featured = document.querySelector("[data-feed='featured']");
  if (featured) featured.innerHTML = items.slice(0, 3).map((p, i) => card(p, i === 0 ? "post-lg" : "")).join("");

  // Feed page: everything + filters
  const all = document.querySelector("[data-feed='all']");
  const filters = document.querySelector("[data-feed-filters]");
  if (all) {
    all.innerHTML = items.map(p => card(p)).join("");
    const count = document.querySelector("[data-feed-count]");
    if (count) count.textContent = String(items.length).padStart(2, "0");
    if (filters) {
      const types = ["All", ...new Set(items.map(p => p.type))];
      filters.innerHTML = types.map((t, i) => `<button class="chip-btn${i ? "" : " on"}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
      filters.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        filters.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
        all.querySelectorAll(".post").forEach(el => { el.hidden = b.dataset.t !== "All" && el.dataset.type !== b.dataset.t; });
      });
    }
  }
  startClips();
})();
