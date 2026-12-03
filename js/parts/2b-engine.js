  /* ================= HERO: glass engineering stack ================= */
  function engine() {
    const el = $("#eng");
    if (!el) return;
    const look = (ED.screens && ED.screens.hero) || "";
    const leds = Array.from({ length: 24 }, (_, i) => `<i style="--d:${(i * 0.37) % 2.4}s"></i>`).join("");
    const routes = [["GET", "/v1/looks", "200", "38ms"], ["POST", "/v1/cart", "201", "41ms"], ["GET", "/v1/drops/live", "200", "12ms"], ["PUT", "/v1/orders/1048", "200", "55ms"], ["POST", "/v1/agents/run", "202", "90ms"]];
    const layers = [
      ["04", "Interface", "60 fps", `<div class="l-ui"><div class="l-ui-nav"><b>Atelier.</b><span></span><span></span><span></span></div><div class="l-ui-hero"><img src="${look}" alt="" /><em>The quiet edit.</em></div><div class="l-ui-cards"><i></i><i></i><i></i></div></div>`],
      ["03", "API", "p95 41ms", `<div class="l-api">${routes.map(([m, r, c, t], i) => `<p style="--d:${i * 0.6}s"><b>${m}</b><span>${r}</span><em>${c}</em><small>${t}</small></p>`).join("")}</div>`],
      ["02", "Logic · AI", "12 agents", `<svg class="l-graph" viewBox="0 0 200 200"><g class="edges"><path d="M30 40 L100 70 L170 40 M100 70 L60 140 L100 170 L150 130 L100 70 M60 140 L30 40 M150 130 L170 40"/></g><g class="nodes"><circle cx="30" cy="40" r="7"/><circle cx="100" cy="70" r="11"/><circle cx="170" cy="40" r="7"/><circle cx="60" cy="140" r="8"/><circle cx="150" cy="130" r="8"/><circle cx="100" cy="170" r="6"/></g><circle class="spark" r="4"><animateMotion dur="3.2s" repeatCount="indefinite" path="M30 40 L100 70 L150 130 L100 170 L60 140 L30 40"/></circle><circle class="spark" r="3"><animateMotion dur="2.4s" begin="-1s" repeatCount="indefinite" path="M170 40 L100 70 L60 140 L100 170"/></circle></svg>`],
      ["01", "Infra", "99.99%", `<div class="l-infra">${leds}</div>`],
    ];
    const pillars = [[22, 30], [70, 24], [48, 62], [80, 74], [28, 80], [60, 44]];
    el.innerHTML = `
      <div class="eng-tilt"><div class="eng-scene" id="eng-scene">
        ${layers.map(([n, name, metric, body], i) => `<div class="eng-layer" style="--i:${3 - i}" data-name="${name}"><div class="eng-plate"><span class="eng-tag"><b>${n}</b> ${name}</span>${body}</div></div>`).join("")}
        ${pillars.map(([x, y], i) => `<div class="eng-pillar" style="left:${x}%;top:${y}%;--d:${i * 0.55}s"><i></i></div>`).join("")}
      </div></div>
      <ul class="eng-legend">${layers.map(([n, name, metric]) => `<li><span>${n} — ${name}</span><b data-metric>${metric}</b></li>`).join("")}</ul>
      <div class="eng-term"><div class="eng-term-top"><i></i><i></i><i></i><span>ltl — deploy</span></div><pre id="eng-code"></pre></div>`;

    // typing terminal
    const code = $("#eng-code");
    const lines = [
      ["$ ltl deploy --stack commerce", "cmd"],
      ["✓ interface   built · 2.1s", "ok"],
      ["✓ api         38 routes · p95 41ms", "ok"],
      ["✓ logic       12 agents · evals 98%", "ok"],
      ["✓ infra       3 regions · healthy", "ok"],
      ["→ live  atelier.shop", "live"],
    ];
    if (reduced) code.innerHTML = lines.map(([t, k]) => `<span class="${k}">${t}</span>`).join("\n");
    else {
      let li = 0, ci = 0, out = "";
      const step = () => {
        if (li >= lines.length) { setTimeout(() => { li = 0; ci = 0; out = ""; step(); }, 2600); return; }
        const [t, k] = lines[li];
        ci++;
        code.innerHTML = out + `<span class="${k}">${t.slice(0, ci)}</span><u></u>`;
        if (ci >= t.length) { out += `<span class="${k}">${t}</span>\n`; li++; ci = 0; setTimeout(step, li === 1 ? 500 : 260); }
        else setTimeout(step, li === 0 ? 55 : 14);
      };
      setTimeout(step, 2200);
    }

    // live-ish metrics
    const metrics = $$("[data-metric]", el);
    if (!reduced) setInterval(() => {
      metrics[0].textContent = `${58 + Math.round(Math.random() * 2)} fps`;
      metrics[1].textContent = `p95 ${36 + Math.round(Math.random() * 9)}ms`;
      metrics[2].textContent = `${10 + Math.round(Math.random() * 4)} agents`;
    }, 1400);

    const scene = $("#eng-scene"), tilt = $(".eng-tilt", el);
    // hover a layer -> lift it
    $$(".eng-layer", el).forEach((l, i) => {
      l.addEventListener("pointerenter", () => { l.classList.add("is-hot"); $$(".eng-legend li", el)[i].classList.add("is-hot"); });
      l.addEventListener("pointerleave", () => { l.classList.remove("is-hot"); $$(".eng-legend li", el)[i].classList.remove("is-hot"); });
    });
    if (!motion) return;
    if (finePointer) {
      const rx = G.quickTo(tilt, "rotationX", { duration: 1.4, ease: "power3" });
      const ry = G.quickTo(tilt, "rotationY", { duration: 1.4, ease: "power3" });
      window.addEventListener("pointermove", (e) => { ry((e.clientX / innerWidth - 0.5) * 16); rx(-(e.clientY / innerHeight - 0.5) * 10); }, { passive: true });
    }
    // scroll: the stack explodes apart and turns
    const hero = el.closest(".hero");
    G.to(scene, { "--gap": 1.9, "--turn": "-80deg", ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1 } });
    G.to(el, { yPercent: -18, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  }
