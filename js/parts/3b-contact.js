  /* ================= CONTACT: Freelancer credential card, seal and badges ================= */
  const BADGE_ICON = {
    preferred: `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l17 6v13c0 11-7.4 19.6-17 23-9.6-3.4-17-12-17-23V9z" fill="#f5b100"/><path d="M24 7.5l13 4.6v9.9c0 8.8-5.6 15.7-13 18.7-7.4-3-13-9.9-13-18.7v-9.9z" fill="#ffc933"/><path d="M24 14l3 6.4 7 .8-5.2 4.8 1.4 6.9L24 29.5l-6.2 3.4 1.4-6.9L14 21.2l7-.8z" fill="#fff"/></svg>`,
    verified: `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2l5.2 4.3 6.7-.6 1.9 6.5 6 3.1-1.6 6.6 3.4 5.8-4.9 4.6-.4 6.8-6.7.9-3.9 5.5L24 43l-5.7 2.5-3.9-5.5-6.7-.9-.4-6.8-4.9-4.6 3.4-5.8L4.2 15.3l6-3.1 1.9-6.5 6.7.6z" fill="#29b2fe"/><path d="M15.5 24.5l5.6 5.6 11.6-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    shareholder: `<img src="/images/fl-shareholder.png" alt="" />`,
  };
  function contactPage() {
    const FL = SITE.freelancer;
    const root$ = $("#fl-root");
    if (!FL || !root$) return;
    const stars = (r) => `<span class="fl-stars" style="--r:${(r / 5) * 100}%" aria-label="${r} out of 5"><i>★★★★★</i><b>★★★★★</b></span>`;
    root$.innerHTML = `
      <div class="fl-card-wrap" id="fl-card-wrap">
        <div class="fl-card" id="fl-card" tabindex="0" aria-label="Freelancer profile card — click to flip">
          <div class="fl-face fl-front">
            <i class="fl-foil"></i><i class="fl-glare"></i>
            <div class="fl-row"><span class="fl-logo"><img src="/images/fl-logo.svg" alt="" />freelancer</span><span class="fl-pref">${BADGE_ICON.preferred}Preferred</span></div>
            <div class="fl-id"><span class="label">Verified freelancer</span><b>${FL.name}</b><span class="fl-user">@${FL.username}</span><em>“${FL.tagline}”</em></div>
            <div class="fl-row fl-bottom"><span>${stars(FL.rating)} <b class="fl-rate">${FL.rating.toFixed(2)}</b> · ${FL.reviews} reviews</span><span>${FL.location}</span></div>
            <span class="fl-chip" aria-hidden="true"></span>
          </div>
          <div class="fl-face fl-back">
            <i class="fl-foil"></i>
            <span class="label">Track record · Freelancer.com</span>
            <ul class="fl-checks">${["Identity verified", "Payment verified", "Phone verified", "Email verified", "Preferred Freelancer SLA", "Foundation Shareholder"].map((t) => `<li>${t}</li>`).join("")}</ul>
            <div class="fl-row fl-bottom"><span>${FL.jobs} jobs completed</span><span>${FL.onTime}% on time</span></div>
          </div>
        </div>
        <span class="fl-hint">Tilt · click to flip</span>
      </div>
      <div class="fl-copy">
        <span class="label">(i) — Hire on Freelancer</span>
        <h2 class="h2" data-words>A <em>preferred</em> freelancer, verified twice over.</h2>
        <p class="fl-lead">Christina works through Freelancer.com, so every project is covered by milestone payments, a written scope and a public track record. Start there, or send a brief below.</p>
        <ul class="fl-badges">${FL.badges.map((b) => `<li class="fl-badge fl-badge--${b.key}"><span class="fl-badge-ico">${BADGE_ICON[b.key]}</span><span><b>${b.name}</b><small>${b.note}</small></span></li>`).join("")}</ul>
        <div class="fl-stats">${[[FL.rating, "", "Rating", 2], [FL.jobs, "", "Jobs completed", 0], [FL.onTime, "%", "On time", 0], [FL.onBudget, "%", "On budget", 0]].map(([n, u, l, d]) => `<div><strong><b data-fl-count="${n}" data-dec="${d}">${motion ? (0).toFixed(d) : n}</b>${u}</strong><span>${l}</span></div>`).join("")}</div>
        <div class="fl-cta">
          <a class="btn" data-magnetic href="${FL.url}" target="_blank" rel="noopener"><span>View profile on Freelancer <span class="ico">↗</span></span></a>
          <a class="btn btn-ghost" data-magnetic href="#contact-form"><span>Write a brief</span></a>
        </div>
        <small class="fl-asof">Figures as listed on Freelancer.com · ${FL.asOf}</small>
      </div>`;
    // skills listed on the profile — a two-way marquee
    const mq = $("#fl-skills");
    if (mq) {
      const half = Math.ceil(FL.skills.length / 2);
      const row = (arr, rev) => `<div class="fl-mq-row ${rev ? "is-rev" : ""}"><div>${[...arr, ...arr].map((s) => `<span>${s}</span>`).join("")}</div></div>`;
      mq.innerHTML = row(FL.skills.slice(0, half)) + row(FL.skills.slice(half), true);
    }
    // seal: rotating ring of credentials
    const seal = $("#fl-seal");
    if (seal) seal.innerHTML = `<svg viewBox="0 0 200 200"><defs><path id="fl-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#fl-ring">Preferred ✦ Verified ✦ Shareholder ✦ ${FL.rating} ★ ✦ </textPath></text></svg><a class="fl-seal-core" href="${FL.url}" target="_blank" rel="noopener" aria-label="Open Freelancer profile">${BADGE_ICON.preferred}<span>${FL.rating}<i>★</i></span></a>`;

    const card = $("#fl-card"), wrap = $("#fl-card-wrap");
    const flip = () => card.classList.toggle("is-flipped");
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    if (!motion) return;
    if (finePointer) {
      const rx = G.quickTo(wrap, "rotationX", { duration: 0.9, ease: "power3" }), ry = G.quickTo(wrap, "rotationY", { duration: 0.9, ease: "power3" });
      wrap.addEventListener("pointermove", (e) => {
        const r = wrap.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ry((x - 0.5) * 22); rx(-(y - 0.5) * 16);
        card.style.setProperty("--mx", `${x * 100}%`); card.style.setProperty("--my", `${y * 100}%`); card.style.setProperty("--ang", `${x * 180 + y * 90}deg`);
      });
      wrap.addEventListener("pointerleave", () => { rx(0); ry(0); });
    }
    G.fromTo(wrap, { rotationY: -70, rotationX: 24, y: 120, autoAlpha: 0 }, { rotationY: 0, rotationX: 0, y: 0, autoAlpha: 1, duration: 1.8, ease: "expo.out", delay: 0.3, scrollTrigger: { trigger: root$, start: "top 85%", once: true } });
    G.fromTo($$(".fl-badge", root$), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: $(".fl-badges", root$), start: "top 92%", once: true } });
    $$("[data-fl-count]", root$).forEach((b) => {
      const o = { v: 0 }, n = +b.dataset.flCount, d = +b.dataset.dec;
      G.to(o, { v: n, duration: 2.2, ease: "power3.out", onUpdate: () => (b.textContent = o.v.toFixed(d)), scrollTrigger: { trigger: b, start: "top 90%", once: true } });
    });
    G.fromTo($$(".fl-stars b", root$), { clipPath: "inset(0 100% 0 0)" }, { clipPath: `inset(0 ${100 - (FL.rating / 5) * 100}% 0 0)`, duration: 2, ease: "power2.out", delay: 0.9 });
    if (seal) G.to(seal, { rotation: 200, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1 } });
  }
