  /* ================= HOME: studio IDE — code that types itself, tests that go green ================= */
  const KW = /\b(export|async|function|const|let|await|if|return|throw|new|import|from|on|jobs|needs|steps|run|runs-on|if)\b/;
  function hl(line) {
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    if (/^\s*(\/\/|#)/.test(line)) return `<i class="tk-c">${esc(line)}</i>`;
    return line.split(/("[^"]*"|'[^']*'|\b\d[\d.%]*\b|\b[A-Za-z_$][\w$-]*\b)/g).map((t, i) => {
      if (i % 2 === 0) return esc(t);
      if (/^["']/.test(t)) return `<i class="tk-s">${esc(t)}</i>`;
      if (/^\d/.test(t)) return `<i class="tk-n">${t}</i>`;
      if (KW.test(t) && t.match(KW)[0] === t) return `<i class="tk-k">${t}</i>`;
      if (/^[A-Z]/.test(t)) return `<i class="tk-t">${t}</i>`;
      return t;
    }).join("").replace(/(\w+)(\()/g, '<i class="tk-f">$1</i>$2');
  }
  function ide() {
    const el = $("#studio-ide");
    if (!el) return;
    const files = [
      { path: "apps/web/checkout.ts", name: "checkout.ts", lang: "TypeScript", code: [
        "// Checkout: wallets first, totals verified on the server",
        "export async function checkout(cart: Cart, user: User) {",
        "  const quote = await api.post(\"/v1/cart/quote\", cart);",
        "  if (!quote.ok) throw new CheckoutError(quote.reason);",
        "  const intent = await stripe.paymentIntents.create({",
        "    amount: quote.amount,",
        "    currency: \"usd\",",
        "    automatic_payment_methods: { enabled: true },",
        "  });",
        "  track(\"checkout_started\", { items: cart.items.length });",
        "  return { clientSecret: intent.client_secret };",
        "}",
      ], tests: ["rejects a tampered total", "prefers Apple Pay when available", "keeps the cart on 3-D Secure retry", "tracks one event per attempt"] },
      { path: "services/copilot/reply.ts", name: "reply.ts", lang: "TypeScript", code: [
        "// Support copilot: grounded answers, human hand-off",
        "export async function reply(thread: Thread) {",
        "  const draft = await claude.messages.create({",
        "    model: \"claude-sonnet-5-5\",",
        "    max_tokens: 800,",
        "    system: policies.forBrand(\"atelier\"),",
        "    messages: thread.toMessages(),",
        "  });",
        "  const score = await evals.grade(draft, thread);",
        "  if (score < 0.8) return handoff(thread, draft);",
        "  return helpdesk.send(thread.id, draft);",
        "}",
      ], tests: ["cites the returns policy", "hands off refunds over $500", "never invents order numbers", "golden set: 98 / 100"] },
      { path: ".github/workflows/ship.yml", name: "ship.yml", lang: "YAML", code: [
        "# Preview on every PR, canary to production on merge",
        "on: [pull_request, push]",
        "jobs:",
        "  test:",
        "    runs-on: ubuntu-latest",
        "    steps:",
        "      - run: pnpm install --frozen-lockfile",
        "      - run: pnpm test --coverage",
        "  deploy:",
        "    needs: test",
        "    run: ltl deploy --canary 10% --promote-after 15m",
      ], tests: ["lint + typecheck", "unit + integration", "e2e on preview URL", "lighthouse budget ≥ 95"] },
    ];
    const tree = [["apps/web", 0], ["checkout.ts", 1, 0], ["product.tsx", 1], ["services/copilot", 0], ["reply.ts", 1, 1], ["infra", 0], ["main.tf", 1], [".github/workflows", 0], ["ship.yml", 1, 2]];
    el.innerHTML = `
      <div class="ide-win">
        <div class="ide-top"><span class="ide-dots"><i></i><i></i><i></i></span><span class="ide-title">atelier — lovethislife</span><span class="ide-branch">⎇ feat/checkout-v2</span></div>
        <div class="ide-body">
          <aside class="ide-tree"><span class="label">Explorer</span>${tree.map(([n, f, k]) => `<p class="${f ? "f" : "d"}" ${k !== undefined ? `data-file="${k}"` : ""}>${f ? "" : "▾ "}${n}</p>`).join("")}</aside>
          <div class="ide-main">
            <div class="ide-tabs">${files.map((f, i) => `<button type="button" data-tab="${i}">${f.name}</button>`).join("")}</div>
            <div class="ide-crumb" id="ide-crumb"></div>
            <pre class="ide-code" id="ide-code"></pre>
            <div class="ide-panel"><div class="ide-panel-head"><b>Tests</b><span id="ide-sum">running…</span></div><ul id="ide-tests"></ul></div>
          </div>
        </div>
        <div class="ide-status"><span>● main ← feat/checkout-v2</span><span id="ide-lang">TypeScript</span><span>UTF-8</span><span id="ide-cov">coverage —</span></div>
      </div>`;
    const code = $("#ide-code", el), tests = $("#ide-tests", el), sum = $("#ide-sum", el);
    let cur = 0, timer = null, running = false;
    const setTab = (i) => {
      cur = i;
      $$(".ide-tabs button", el).forEach((b, k) => b.classList.toggle("on", k === i));
      $$(".ide-tree [data-file]", el).forEach((p) => p.classList.toggle("on", +p.dataset.file === i));
      $("#ide-crumb", el).textContent = files[i].path.split("/").join("  ›  ");
      $("#ide-lang", el).textContent = files[i].lang;
      tests.innerHTML = files[i].tests.map((t) => `<li><i>○</i>${t}</li>`).join("");
      sum.textContent = "waiting…";
    };
    const render = (lines, partial) => lines.map((l, n) => `<span class="ln">${n + 1}</span>${hl(l)}`).join("\n") + (partial !== undefined ? `\n<span class="ln">${lines.length + 1}</span>${hl(partial)}<u></u>` : "");
    const full = (i) => { setTab(i); code.innerHTML = render(files[i].code); $$("li", tests).forEach((li) => { li.classList.add("ok"); li.firstChild.textContent = "✓"; }); sum.textContent = `${files[i].tests.length} passed`; $("#ide-cov", el).textContent = "coverage 94%"; };
    if (reduced) { full(0); return; }
    const play = () => {
      const f = files[cur];
      let ln = 0, ch = 0;
      const typeStep = () => {
        if (!running) return;
        if (ln >= f.code.length) { code.innerHTML = render(f.code); return runTests(); }
        const line = f.code[ln];
        ch = Math.min(line.length, ch + 2 + Math.floor(Math.random() * 3));
        code.innerHTML = render(f.code.slice(0, ln), line.slice(0, ch));
        if (ch >= line.length) { ln++; ch = 0; timer = setTimeout(typeStep, 120); } else timer = setTimeout(typeStep, 22);
      };
      const runTests = () => {
        sum.textContent = "running…";
        $$("li", tests).forEach((li, k) => setTimeout(() => { if (!running) return; li.classList.add("ok"); li.firstChild.textContent = "✓"; if (k === f.tests.length - 1) { sum.textContent = `${f.tests.length} passed · 0 failed`; $("#ide-cov", el).textContent = `coverage ${[94, 91, 96][cur]}%`; timer = setTimeout(() => { setTab((cur + 1) % files.length); play(); }, 2600); } }, 380 * (k + 1)));
      };
      typeStep();
    };
    setTab(0);
    code.innerHTML = render([]);
    $$(".ide-tabs button", el).forEach((b) => b.addEventListener("click", () => { clearTimeout(timer); running = true; setTab(+b.dataset.tab); play(); }));
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; play(); }
      else if (!e.isIntersecting && running) { running = false; clearTimeout(timer); }
    }, { threshold: 0.25 }).observe(el);
    if (motion && finePointer) {
      const win = $(".ide-win", el);
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); G.to(win, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 6, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 5, transformPerspective: 1600, duration: 0.8, ease: "power3", overwrite: "auto" }); });
      el.addEventListener("pointerleave", () => G.to(win, { rotationY: 0, rotationX: 0, duration: 1.2, ease: "power3", overwrite: "auto" }));
    }
    if (motion) G.from($(".ide-win", el), { y: 80, rotationX: 14, transformPerspective: 1600, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  }

  /* ================= HOME: pipeline — commit to customer, scrubbed horizontally ================= */
  function pipeline() {
    const sec = $("#pipeline"), track = $("#pp-track");
    if (!sec || !track) return;
    const bars = (arr) => arr.map(([n, v, w]) => `<p><span>${n}</span><i style="--w:${w}%"></i><b>${v}</b></p>`).join("");
    const stages = [
      ["Plan", "Scope before code", "A short RFC: what changes, what it costs, how we'll know it worked.",
        `<div class="w-card"><small>RFC-112</small><b>Checkout v2 — wallets first</b><ul class="w-check"><li>Scope agreed with the team</li><li>Data model + API contract</li><li>Budget: LCP &lt; 2.0s, p95 &lt; 200ms</li><li>Success metric: checkout completion</li></ul></div>`],
      ["Branch", "Every change gets a URL", "Small branches with their own preview environment, so feedback is on the real thing.",
        `<div class="w-term"><p><em>$</em> git switch -c feat/checkout-v2</p><p><em>$</em> git push -u origin HEAD</p><p class="dim">→ preview building…</p><p class="g">✓ pr-482.preview.atelier.dev</p></div>`],
      ["Build", "Fast, reproducible builds", "Typed end to end, bundles watched like a budget, containers pinned.",
        `<div class="w-card"><small>Bundle — gzip</small><div class="w-bars">${bars([["app", "62 kB", 62], ["checkout", "18 kB", 22], ["vendor", "71 kB", 78], ["css", "9 kB", 12]])}</div><p class="w-foot">✓ built in 41s · cache hit 86%</p></div>`],
      ["Test", "Green before it's merged", "Unit, integration, end-to-end on the preview, accessibility and performance checks.",
        `<div class="w-card"><small>Checks</small><div class="w-bars w-bars--g">${bars([["unit", "212 ✓", 100], ["integration", "48 ✓", 100], ["e2e", "36 ✓", 100], ["a11y", "0 issues", 100]])}</div><p class="w-foot">coverage on core logic 94%</p></div>`],
      ["Review", "A second pair of eyes", "Every PR is read by another engineer, with screenshots and a test plan.",
        `<div class="w-pr"><small>#482 · feat(checkout)</small><b>Wallets-first checkout flow</b><p class="w-diff"><span class="g">+1,204</span> <span class="r">−388</span> · 23 files</p><ul><li>✓ ci / test</li><li>✓ types</li><li>✓ lighthouse 98</li><li>✓ preview approved</li></ul><span class="w-approve">Approved · ready to merge</span></div>`],
      ["Deploy", "Canary, then everyone", "Zero-downtime releases that ramp up while we watch the numbers.",
        `<div class="w-card"><small>Rollout</small><div class="w-ramp">${[1, 10, 50, 100].map((v, i) => `<p style="--d:${i * 0.35}s"><span>${v}%</span><i style="--w:${v}%"></i></p>`).join("")}</div><p class="w-foot">✓ promoted after 15m healthy</p></div>`],
      ["Observe", "Shipping isn't the end", "Dashboards, alerts and error tracking — we watch real users, not just tests.",
        `<div class="w-card"><small>p95 latency — 24h</small><svg class="w-spark" viewBox="0 0 200 60" preserveAspectRatio="none"><path d="M0 42 L15 38 L30 44 L45 30 L60 34 L75 28 L90 32 L105 22 L120 26 L135 18 L150 24 L165 16 L180 20 L200 14"/></svg><div class="w-kpi"><p><b>142ms</b><span>p95</span></p><p><b>0.02%</b><span>errors</span></p><p><b>99.98%</b><span>uptime</span></p></div></div>`],
    ];
    track.innerHTML = `<svg class="pp-graph" id="pp-graph" aria-hidden="true"><path class="pp-main-bg"/><path class="pp-branch-bg"/><path class="pp-main" pathLength="1"/><path class="pp-branch" pathLength="1"/>${stages.map(() => `<circle r="9"/>`).join("")}</svg>` +
      stages.map(([t, k, p, w], i) => `<article class="pp-stage" data-i="${i}"><span class="pp-no">${pad(i + 1)}</span><span class="label">${k}</span><h3>${t}</h3><p>${p}</p><div class="pp-widget">${w}</div></article>`).join("");
    const readout = [["Tests", [0, 0, 0, 212, 296, 296, 296]], ["Coverage", ["—", "—", "—", "94%", "94%", "94%", "94%"]], ["Build", ["—", "—", "41s", "41s", "41s", "41s", "41s"]], ["Traffic", ["0%", "0%", "0%", "0%", "0%", "100%", "100%"]]];
    $("#pp-readout").innerHTML = readout.map(([l]) => `<div><span class="label">${l}</span><b>—</b></div>`).join("") + `<small class="pp-note">Sample release · illustrative</small>`;
    const rb = $$("#pp-readout b"), st = $$(".pp-stage", track), circles = $$("#pp-graph circle"), stageLbl = $("#pp-stage"), bar = $("#pp-bar");
    const use = motion && !isMobile();
    sec.classList.toggle("is-pinned", use);
    const setActive = (k) => {
      st.forEach((s, i) => { s.classList.toggle("is-on", i <= k); s.classList.toggle("is-cur", i === k); });
      circles.forEach((c, i) => c.classList.toggle("on", i <= k));
      readout.forEach(([, v], i) => (rb[i].textContent = v[Math.max(0, k)]));
      stageLbl.textContent = `Stage ${pad(k + 1)} — ${stages[k][0]}`;
    };
    if (!use) { setActive(stages.length - 1); st.forEach((s) => s.classList.add("is-on")); return; }
    const BR = [1, 5]; // branch from stage 2 to merge at stage 6
    let X = [], W = 0;
    const layout = () => {
      W = track.scrollWidth;
      const tr = track.getBoundingClientRect();
      X = st.map((s) => { const r = s.getBoundingClientRect(); return r.left - tr.left + 28; });
      const svg = $("#pp-graph"), yM = 34, yB = 6, x0 = X[0], xN = W;
      svg.setAttribute("viewBox", `0 -10 ${W} 60`);
      svg.style.width = `${W}px`;
      const main = `M${x0} ${yM} L${xN} ${yM}`;
      const a = X[BR[0]], b = X[BR[1]];
      const branch = `M${a} ${yM} C${a + 60} ${yM} ${a + 40} ${yB} ${a + 110} ${yB} L${b - 110} ${yB} C${b - 40} ${yB} ${b - 60} ${yM} ${b} ${yM}`;
      $$(".pp-main, .pp-main-bg", svg).forEach((p) => p.setAttribute("d", main));
      $$(".pp-branch, .pp-branch-bg", svg).forEach((p) => p.setAttribute("d", branch));
      circles.forEach((c, i) => { c.setAttribute("cx", X[i]); c.setAttribute("cy", i > BR[0] && i < BR[1] ? yB : yM); });
    };
    layout();
    let last = -1;
    const render = (p) => {
      const max = Math.max(0, W - innerWidth + innerWidth * 0.08);
      const q = G.utils.clamp(0, 1, (p - 0.05) / 0.9);
      track.style.transform = `translate3d(${-q * max}px,0,0)`;
      const k = Math.min(stages.length - 1, Math.floor(p * stages.length * 0.999 + 0.15));
      $(".pp-main").style.strokeDashoffset = 1 - Math.min(1, p * 1.08);
      const bp = G.utils.clamp(0, 1, (p * stages.length - BR[0] + 0.15) / (BR[1] - BR[0]));
      $(".pp-branch").style.strokeDashoffset = 1 - bp;
      bar.style.transform = `scaleX(${p})`;
      if (k !== last) { last = k; setActive(k); }
    };
    render(0);
    ST.create({
      trigger: $("#pp-pin"), start: "top top", end: () => `+=${innerHeight * 3.2}`, pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (s) => render(s.progress), onRefresh: (s) => { layout(); render(s.progress); },
    });
  }
