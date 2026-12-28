  /* ================= HOME: 3D lookbook — pages flip on scroll ================= */
  function showcase() {
    const sec = $("#showcase"), book = $("#lb-book");
    if (!sec || !book) return;
    const S = ED.screens || { products: [], feed: [] };
    const U = window.UNSPLASH;
    const bars = [38, 52, 44, 61, 58, 72, 66, 80, 74, 88, 70, 92, 84, 96];
    const photo = (id, n, t, s) => `<div class="lb-photo"><img src="${U(id, 1200)}" alt="" loading="lazy" /><div class="lb-photo-cap"><span>Look ${n}</span><b>${t}</b><small>${s}</small></div><span class="lb-folio">${n}</span></div>`;
    const shop = `<div class="lb-ui lb-ui--web"><div class="lb-ui-chrome"><i></i><i></i><i></i><span>atelier.shop</span></div><div class="lb-scroll"><div class="shop">
        <div class="shop-nav"><b>Atelier.</b><span><i>New</i><i>Women</i><i>Men</i></span><span>Bag (2)</span></div>
        <div class="shop-hero"><img src="${S.hero}" alt="" loading="lazy" /><div><h4>The quiet<br><em>edit.</em></h4><small>Shop the drop →</small></div></div>
        <div class="shop-row"><span>New arrivals</span><span>View all →</span></div>
        <div class="shop-grid">${S.products.map((p) => `<div class="shop-card"><div class="im"><img src="${p.src}" alt="" loading="lazy" /></div><p>${p.name}<span>${p.price}</span></p></div>`).join("")}</div>
        <div class="shop-foot">Free returns, <em>always.</em></div></div></div></div>`;
    const app = `<div class="lb-ui lb-ui--app"><div class="lb-phone"><div class="lb-scroll"><div class="app">
        <div class="app-top"><b>Atelier</b><span>●●</span></div>
        <div class="app-chips"><span>For you</span><span>New</span><span>Linen</span><span>Evening</span></div>
        ${S.feed.map((f) => `<div class="app-card"><div class="im"><img src="${f.src}" alt="" loading="lazy" /></div><b>${f.t}</b><span>${f.s}</span></div>`).join("")}
      </div></div></div><ul class="lb-notes"><li><b>Gestures</b> swipe to save, pinch to zoom</li><li><b>Offline</b> boards cached on device</li><li><b>Push</b> drops timed to local habits</li></ul></div>`;
    const dash = `<div class="lb-ui lb-ui--ops"><div class="dash">
        <div class="dash-top"><b>Drop-day cockpit</b><span>Live · 14 days</span></div>
        <div class="dash-kpis"><div><small>Revenue</small><strong>$84.2k</strong><em>▲ 18%</em></div><div><small>Orders</small><strong>1,284</strong><em>▲ 9%</em></div><div><small>Conv.</small><strong>3.9%</strong><em>▲ 0.6</em></div><div><small>SLA</small><strong>99.9%</strong><em>healthy</em></div></div>
        <div class="dash-chart">${bars.map((h) => `<i style="height:${h}%"></i>`).join("")}</div>
        <div class="dash-table"><p><span>Order</span><span>Item</span><span>Total</span><span>Status</span></p>${S.products.slice(0, 4).map((p, i) => `<p><span>#10${48 + i}</span><span>${p.name}</span><span>${p.price}</span><span>Paid</span></p>`).join("")}</div>
      </div></div>`;
    const leaves = [
      [`<div class="lb-cover"><img src="${U("1554412933-514a83d2f3c8", 1400)}" alt="" /><div class="lb-cover-mast"><span>lovethislife</span><b>The <em>Lookbook</em></b><small>Vol. 27 — Software, tailored.</small></div><span class="lb-cover-bar">Web · Mobile · Commerce · AI · Infra</span></div>`,
        photo("1515886657613-9f3515b0c78f", "01", "The storefront", "Editorial commerce, headless and fast.")],
      [shop, photo("1495385794356-15371f348c31", "02", "The app", "The same catalog, native in the pocket.")],
      [app, photo("1488161628813-04466f872be2", "03", "The back office", "Calm dashboards for loud drop days.")],
      [dash, photo("1566174053879-31528523f8ae", "04", "Your collection", "Cut to measure — from brief to launch.")],
    ];
    const N = leaves.length;
    book.innerHTML = `
      <div class="lb-base"><div class="lb-end"><span class="label">Fin.</span><b>Your brand,<br><em>next season.</em></b><p>Every page you just turned is a stack we ship. Let's write yours.</p><a class="btn" href="/contact/#contact-form"><span>Start a project <span class="ico">→</span></span></a></div></div>
      ${leaves.map(([f, b], i) => `<div class="lb-leaf" data-i="${i}"><div class="lb-face lb-face--front">${f}<i class="lb-shade"></i></div><div class="lb-face lb-face--back">${b}<i class="lb-shade"></i></div></div>`).join("")}
      <div class="lb-spine"></div>`;
    // moodboard scraps floating around the book (real products)
    const scraps = [["1523275335684-37898b6baf30", "Field watch", "-8"], ["1584917865442-de89df76afd3", "Rouge bag", "6"], ["1543163521-1bf539c55dd2", "Print heel", "-4"], ["1505740420928-5e560c06d30e", "Studio audio", "9"]];
    $("#lb-scraps").innerHTML = scraps.map(([id, t, r], i) => `<figure class="lb-scrap lb-scrap--${i}" style="--r:${r}deg"><img src="${U(id, 500)}" alt="" loading="lazy" /><figcaption>${t}</figcaption></figure>`).join("");

    const caps = [
      ["Vol. 27", "Open the lookbook.", "Every spread pairs a look with the live software behind it."],
      ["01 — Web", "The storefront.", "An editorial store on a headless stack — fast, measurable, on-brand."],
      ["02 — Mobile", "Then, the app.", "Native-feel gestures, offline boards and push that lands right."],
      ["03 — Ops", "The back office.", "Dashboards, automations and infra that keep drop day calm."],
      ["04 — You", "Your season next.", "Bring a brief. Leave with a product that wears well."],
    ];
    $("#sc-caps").innerHTML = caps.map(([k, h, p], i) => `<div class="sc-cap" data-i="${i}"><span class="label">${k}</span><h3>${h}</h3><p>${p}</p></div>`).join("");
    $("#sc-steps").innerHTML = caps.slice(1).map(([k]) => `<div class="sc-step"><b style="font-weight:500">${k}</b><span><i></i></span></div>`).join("");

    const leafEls = $$(".lb-leaf", book), capEls = $$(".sc-cap", sec), stepEls = $$(".sc-step", sec);
    const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    let lastCap = -1;
    const render = (p) => {
      const T = p * (N + 0.7) - 0.25; // flip k happens for T in [k, k+1]
      let opened = 0;
      leafEls.forEach((el, i) => {
        const u = ease(G ? G.utils.clamp(0, 1, (T - i) / 0.78) : Math.min(1, Math.max(0, (T - i) / 0.78)));
        const rot = -180 * u;
        const lift = Math.sin(u * Math.PI);
        const z = u > 0.5 ? i + 1 : N - i + 1;
        el.style.transform = `translateZ(${z * 0.6 + lift * 40}px) rotateY(${rot}deg)`;
        el.style.setProperty("--sh", lift.toFixed(3));
        el.style.setProperty("--curl", (lift * (u < 0.5 ? 1 : -1)).toFixed(3));
        if (i === 0) opened = u;
      });
      // closed book sits centred; opening slides it so the spread is centred
      book.style.setProperty("--open", opened.toFixed(3));
      const c = G ? G.utils.clamp(0, N, Math.round(T + 0.1)) : 0;
      if (c !== lastCap) { lastCap = c; capEls.forEach((e, i) => e.classList.toggle("is-on", i === c)); }
      stepEls.forEach((el, r) => { const f = Math.min(1, Math.max(0, T - r)); $("i", el).style.transform = `scaleX(${f})`; el.classList.toggle("is-on", f > 0 && f < 1.0001 && Math.round(T + 0.1) === r + 1); });
      sec.style.setProperty("--p", p.toFixed(4));
    };

    if (!motion) {
      // static: show the first spread open
      render(1.25 / (N + 0.7));
      sec.classList.add("is-static");
      return;
    }
    render(0);
    if (finePointer) {
      const tilt = $(".lb-tilt", sec);
      const rx = G.quickTo(tilt, "rotationX", { duration: 1.2, ease: "power3" });
      const ry = G.quickTo(tilt, "rotationY", { duration: 1.2, ease: "power3" });
      window.addEventListener("pointermove", (e) => { ry((e.clientX / innerWidth - 0.5) * 10); rx(-(e.clientY / innerHeight - 0.5) * 6); }, { passive: true });
    }
    ST.create({ trigger: $(".sc-pin", sec), start: "top top", end: "+=420%", pin: true, scrub: 1, anticipatePin: 1, onUpdate: (s) => render(s.progress) });
  }

  /* ================= HOME: the rotunda — an arched gallery that turns with scroll ================= */
  function corridor() {
    const sec = $("#work"), ring = $("#rt-ring");
    if (!sec || !ring) return;
    const items = STACKS.flatMap((s) => (s.products || []).slice(0, 2).map((p) => ({ ...p, stack: s })));
    const N = items.length;

    $("#wk-list").innerHTML = items.map((p, i) => `
      <article class="wk-item"><figure><img src="${p.still || p.look || p.src}" alt="" loading="lazy" /><img class="wk-item-ui" src="${p.src}" alt="${p.alt}" loading="lazy" /></figure>
      <div><span class="label">${pad(i + 1)} — Concept · ${p.stack.short} · ${p.device}</span><h3>${accent(p.title)}</h3><p>${p.solution}</p><a class="link-u" href="/${p.stack.slug}/">View stack →</a></div></article>`).join("");

    $("#wk-plaques").innerHTML = items.map((p, i) => `
      <div class="wk-plaque" data-i="${i}">
        <span class="label">${pad(i + 1)} — Concept · ${p.stack.short} · ${(p.built || []).join(" · ") || p.device}</span>
        <h3>${accent(p.title)}</h3>
        <p>${p.solution}</p>
        <a class="link-u" href="/${p.stack.slug}/">View stack →</a>
      </div>`).join("");

    const use3d = motion && !isMobile();
    sec.classList.toggle("is-3d", use3d);
    if (!use3d) { $$(".wk-hint", sec).forEach((h) => h.remove()); return; }

    const STEP = 360 / N;
    ring.innerHTML = items.map((p, i) => `
      <a class="rt-panel" href="/${p.stack.slug}/" style="--a:${i * STEP}deg" data-i="${i}" aria-label="${p.title}">
        <div class="rt-front">
          <div class="rt-arch"><img src="${p.still || p.look || p.src}" alt="" loading="lazy" /></div>
          <div class="rt-ui"><img src="${p.src}" alt="" loading="lazy" /></div>
          <span class="rt-no">${pad(i + 1)}</span>
        </div>
        <div class="rt-back"><b>${p.stack.short}</b><span>${pad(i + 1)}</span></div>
      </a>`).join("");

    const panels = $$(".rt-panel", ring), plaques = $$(".wk-plaque", sec);
    const countEl = $("#wk-count"), prog = $("#wk-progress"), intro = $("#wk-intro"), word = $(".rt-word", sec);
    const layout = () => {
      const w = Math.min(innerWidth * 0.19, innerHeight * 0.37, 340);
      const R = (w * N) / (2 * Math.PI) * 1.32;
      ring.style.setProperty("--w", `${w}px`);
      ring.style.setProperty("--R", `${R}px`);
    };
    layout();
    const hold = (f) => { const u = G.utils.clamp(0, 1, (f - 0.2) / 0.6); return u * u * (3 - 2 * u); };
    let last = -2;
    const render = (p) => {
      const s = -0.6 + p * (N - 1 + 1.1);
      let g;
      if (s < 0 || s > N - 1) g = s; else { const k = Math.floor(s); g = k + hold(s - k); }
      const rot = -g * STEP;
      ring.style.transform = `translateZ(calc(var(--R) * -1.12)) rotateX(-9deg) rotateY(${rot}deg)`;
      panels.forEach((el, i) => {
        let d = Math.abs(((i - g) % N + N + N / 2) % N - N / 2);
        el.style.setProperty("--near", Math.max(0, 1 - d / 1.6).toFixed(3));
      });
      const a = Math.round(G.utils.clamp(0, N - 1, g));
      const active = Math.abs(g - a) < 0.3 && s > -0.3 ? a : -1;
      if (active !== last) {
        last = active;
        plaques.forEach((pl, i) => pl.classList.toggle("is-active", i === active));
        panels.forEach((pl, i) => pl.classList.toggle("is-active", i === active));
        countEl.innerHTML = `<b>${pad(active >= 0 ? active + 1 : 0)}</b> / ${pad(N)}`;
      }
      intro.style.opacity = G.utils.clamp(0, 1, (-s - 0.1) / 0.4);
      word.style.transform = `translateX(${-p * 40}%)`;
      prog.style.transform = `scaleX(${p})`;
    };
    render(0);
    if (finePointer) {
      const tilt = $(".rt-tilt", sec);
      const ry = G.quickTo(tilt, "rotationY", { duration: 1.4, ease: "power3" });
      const rx = G.quickTo(tilt, "rotationX", { duration: 1.4, ease: "power3" });
      window.addEventListener("pointermove", (e) => { ry((e.clientX / innerWidth - 0.5) * 8); rx(-(e.clientY / innerHeight - 0.5) * 6); }, { passive: true });
    }
    ST.create({
      trigger: $("#wk-pin"), start: "top top", end: () => `+=${innerHeight * (N * 0.55 + 1)}`,
      pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (self) => render(self.progress),
      onRefresh: (self) => { layout(); render(self.progress); },
    });
  }
