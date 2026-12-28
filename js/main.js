/* lovethislife v6 — built from js/parts/*.js (concatenated into js/main.js) */
(function () {
  "use strict";
  const ED = window.EDITORIAL || {};
  const root = document.documentElement;
  const pad = (n, l = 2) => String(Math.max(0, Math.round(n))).padStart(l, "0");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isMobile = () => window.innerWidth < 900;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const G = window.gsap;
  const ST = window.ScrollTrigger;
  const motion = !!(G && ST) && !reduced;
  if (G && ST) G.registerPlugin(ST);

  const NAV = [
    ["Stacks", "/#stacks"],
    ["Work", "/#work"],
    ["Studio", "/#studio"],
    ["Contact", "/contact/"],
  ];

  /* Wrap the last word of a title in <em> (red italic accent). */
  const accent = (t) => {
    const parts = t.split(" ");
    if (parts.length < 2) return `<em>${t}</em>`;
    const last = parts.pop();
    return `${parts.join(" ")} <em>${last}</em>`;
  };

  /* ---------------- lazy video: load + play only near the viewport ---------------- */
  // phones (or data-saver) get Pexels' 640×360 rendition: 6–9× lighter than the HD files
  const VIDEO_SD = { 13522169: "sd_640_360_25fps", 13907599: "sd_640_360_30fps", 3129671: "sd_640_360_30fps", 3130182: "sd_640_360_30fps", 3141208: "sd_640_360_25fps", 6756650: "sd_640_360_24fps", 7005445: "sd_640_360_30fps", 8195083: "sd_640_360_25fps" };
  const lightVideo = window.matchMedia("(max-width: 899px)").matches || !!(navigator.connection && navigator.connection.saveData);
  function videoSrc(src) {
    const m = lightVideo && src && src.match(/video-files\/(\d+)\/\1-[a-z]+_\d+_\d+_\d+fps\.mp4$/);
    return m && VIDEO_SD[m[1]] ? src.replace(/-[a-z]+_\d+_\d+_\d+fps\.mp4$/, `-${VIDEO_SD[m[1]]}.mp4`) : src;
  }
  function lazyVideo(v, src) {
    if (!v || !src) return;
    src = videoSrc(src);
    v.muted = true;
    v.playsInline = true;
    v.loop = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) { v.src = src; }
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else if (v.src) v.pause();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(v);
  }

  /* ---------------- smooth scroll (Lenis) ---------------- */
  let lenis = null;
  function smooth() {
    if (!motion || !window.Lenis) return;
    lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", ST.update);
    G.ticker.add((t) => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
  }
  // elements land just below the floating header
  const headerGap = () => -((parseFloat(getComputedStyle(root).getPropertyValue("--hd-h")) || 84) + 24);
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), offset: typeof target === "number" ? 0 : headerGap() });
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname.replace(/\/$/, "") !== location.pathname.replace(/\/$/, "") || !url.hash) return;
    const t = url.hash === "#top" ? 0 : $(url.hash);
    if (t === null) return;
    e.preventDefault();
    setMenu(false);
    scrollToTarget(t);
  });

  // arriving with a #hash (e.g. "Start a project" → /contact/#contact-form): most of the page is built by
  // JS after the browser's own jump, and loading can still shift things, so keep the target in place until
  // the page has settled (≈3s after load) — unless the visitor scrolls, taps or types first
  function arriveAtHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const t = id && id !== "top" && document.getElementById(id);
    if (!t) return;
    const land = () => {
      if (lenis) lenis.scrollTo(t, { offset: headerGap(), immediate: true, force: true });
      else window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY + headerGap(), behavior: "auto" });
    };
    let user = false, until = Infinity;
    const stop = () => (user = true);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach((ev) => addEventListener(ev, stop, { once: true, passive: true }));
    const hold = () => {
      if (user || performance.now() > until) return;
      if (Math.abs(t.getBoundingClientRect().top + headerGap()) > 30) land();
      requestAnimationFrame(hold);
    };
    const loaded = () => { if (ST) ST.refresh(); until = performance.now() + 3000; land(); };
    land();
    requestAnimationFrame(hold);
    if (document.readyState === "complete") loaded();
    else window.addEventListener("load", loaded, { once: true });
    // put the cursor in the first field (desktop only — on phones it would pop the keyboard)
    const first = t.querySelector("input:not([tabindex='-1']), textarea");
    if (first && finePointer) setTimeout(() => first.focus({ preventScroll: true }), 700);
  }

  /* ---------------- theme follows the section in view ---------------- */
  function setTheme(t) {
    if (root.dataset.theme === t) return;
    root.dataset.theme = t;
    const m = $('meta[name="theme-color"]');
    if (m) m.content = t === "light" ? "#fafaf8" : "#0b0b0b";
  }
  function themes() {
    const secs = $$("[data-tone]");
    if (!secs.length) return setTheme("light");
    setTheme(secs[0].dataset.tone);
    if (G && ST) {
      secs.forEach((s) =>
        ST.create({
          trigger: s,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => self.isActive && setTheme(s.dataset.tone),
        }),
      );
    } else {
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && setTheme(e.target.dataset.tone)),
        { rootMargin: "-50% 0px -50% 0px" },
      );
      secs.forEach((s) => io.observe(s));
    }
  }

  /* ---------------- text splitting ---------------- */
  // chars: keeps <em>, each word is nowrap so lines break between words
  function splitChars(el) {
    if (el.dataset.split) return $$(".ch", el);
    el.dataset.split = "1";
    const walk = (node, into) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return into.appendChild(document.createTextNode(" "));
            const word = document.createElement("span");
            word.style.display = "inline-block";
            word.style.whiteSpace = "nowrap";
            [...w].forEach((c) => {
              const s = document.createElement("span");
              s.className = "ch";
              s.textContent = c;
              word.appendChild(s);
            });
            into.appendChild(word);
          });
        } else if (n.nodeType === 1) {
          const clone = n.cloneNode(false);
          walk(n, clone);
          into.appendChild(clone);
        }
      });
    };
    const frag = document.createElement("span");
    walk(el, frag);
    el.replaceChildren(...frag.childNodes);
    return $$(".ch", el);
  }
  // words: each word in an overflow mask
  function splitWords(el, masked = true) {
    if (el.dataset.split) return $$(".wd", el);
    el.dataset.split = "1";
    const walk = (node, into) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return into.appendChild(document.createTextNode(" "));
            const s = document.createElement("span");
            s.className = "wd";
            s.textContent = w;
            if (masked) {
              const m = document.createElement("span");
              m.className = "wd-mask";
              m.appendChild(s);
              into.appendChild(m);
            } else into.appendChild(s);
          });
        } else if (n.nodeType === 1) {
          const clone = n.cloneNode(false);
          walk(n, clone);
          into.appendChild(clone);
        }
      });
    };
    const frag = document.createElement("span");
    walk(el, frag);
    el.replaceChildren(...frag.childNodes);
    return $$(".wd", el);
  }

  /* generic scroll reveals */
  function reveals(scope = document) {
    if (!motion) return;
    $$("[data-chars]:not(.hero-line)", scope).forEach((el) => {
      const chars = splitChars(el);
      G.from(chars, {
        yPercent: 110, rotationX: -90, transformPerspective: 900, transformOrigin: "50% 100% -0.3em",
        duration: 1.5, ease: "expo.out", stagger: { each: 0.025 },
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    $$("[data-words]", scope).forEach((el) => {
      const words = splitWords(el);
      G.from(words, { yPercent: 135, rotate: 4, duration: 1.4, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    $$("[data-scrub-words]", scope).forEach((el) => {
      const words = splitWords(el, false);
      G.to(words, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
    });
    $$("[data-reveal]", scope).forEach((el) => {
      G.from(el, { y: 60, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    $$("[data-stagger]", scope).forEach((el) => {
      G.from(el.children, { y: 50, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    $$("[data-parallax]", scope).forEach((el) => {
      const amt = Number(el.dataset.parallax) || 0.1;
      G.fromTo(el, { yPercent: -amt * 50 }, { yPercent: amt * 50, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$("[data-clip]", scope).forEach((el) => {
      G.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
  }
  if (!motion) {
    // make sure scrub-words are readable without animation
    document.addEventListener("DOMContentLoaded", () => $$("[data-scrub-words]").forEach((el) => (el.style.opacity = 1)));
  }

  /* ---------------- magnetic buttons (elastic return) ---------------- */
  function magnetic(scope = document) {
    if (!motion || !finePointer) return;
    $$("[data-magnetic]", scope).forEach((el) => {
      const inner = el.firstElementChild;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        G.to(el, { x: x * 0.35, y: y * 0.35, duration: 0.8, ease: "power3.out" });
        if (inner) G.to(inner, { x: x * 0.15, y: y * 0.15, duration: 0.8, ease: "power3.out" });
      });
      el.addEventListener("pointerleave", () => {
        G.to(el, { x: 0, y: 0, duration: 1.2, ease: "elastic.out(1, 0.4)" });
        if (inner) G.to(inner, { x: 0, y: 0, duration: 1.2, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ---------------- live LA clock ---------------- */
  function clock() {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => {
      const t = fmt.format(new Date());
      $$("[data-clock]").forEach((n) => (n.textContent = t));
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------------- scroll progress bar ---------------- */
  function scrollProgress() {
    const bar = $(".scroll-progress");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------------- header + menu ---------------- */
  let setMenu = () => {};
  function renderHeader() {
    const el = $("#site-header");
    if (!el) return;
    el.innerHTML = `
      <header class="hd" id="header">
        <div class="hd-bar">
          <a class="hd-logo" href="/" aria-label="lovethislife home">
            <img src="/images/logo.svg" alt="" width="32" height="32" />
            <span><b>lovethislife</b><small>Software studio · Los Angeles</small></span>
          </a>
          <nav class="hd-nav" aria-label="Primary">
            ${NAV.map(([l, h], i) => `<a href="${h}"><sup>${pad(i + 1)}</sup><span class="t" data-t="${l}">${l}</span></a>`).join("")}
          </nav>
          <div class="hd-right">
            <span class="hd-clock"><i class="pulse"></i>Los Angeles <time data-clock>--:--</time></span>
            <button class="hd-menu" id="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu">
              <span class="hd-menu-label">Menu</span><span class="hd-burger" aria-hidden="true"><i></i><i></i></span>
            </button>
          </div>
        </div>
      </header>
      <div class="menu" id="menu" aria-hidden="true">
        <div class="menu-inner">
          <div>
            <span class="label">(Index)</span>
            <ol class="menu-main">${NAV.map(([l, h], i) => `<li><a href="${h}"><span>${pad(i + 1)}</span>${l}</a></li>`).join("")}</ol>
          </div>
          <div class="menu-side">
            <div>
              <span class="label">(Stacks)</span>
              <ul>${STACKS.map((s, i) => `<li><a href="/${s.slug}/"><span>${pad(i + 1)}</span>${s.title}</a></li>`).join("")}</ul>
            </div>
            <div>
              <span class="label">(Say hello)</span>
              <p style="margin-top:12px"><a class="menu-mail" href="tel:${SITE.contact.tel}">Call ${SITE.contact.phone}</a></p>
              <p><a class="menu-mail menu-mail--sm" href="mailto:${SITE.contact.email}">${SITE.contact.email}</a></p>
              <p><a class="menu-mail" href="/contact/#contact-form">Start a project →</a></p>
              <p><a class="menu-mail" href="https://www.freelancer.com/u/floatingfish29" target="_blank" rel="noopener">Preferred Freelancer ↗</a></p>
              <p class="label" style="margin-top:18px">${SITE.contact.location} · <time data-clock>--:--</time></p>
            </div>
          </div>
        </div>
      </div>`;

    const header = $("#header");
    const btn = $("#menu-btn");
    const menu = $("#menu");
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-compact", y > 40);
      if (!root.classList.contains("menu-open")) header.classList.toggle("is-hidden", y > lastY + 2 && y > 700);
      if (y < lastY - 2) header.classList.remove("is-hidden");
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    setMenu = (open) => {
      root.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      $(".hd-menu-label", btn).textContent = open ? "Close" : "Menu";
      header.classList.remove("is-hidden");
      if (lenis) open ? lenis.stop() : lenis.start();
    };
    btn.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  }

  /* ---------------- footer (wordmark rises letter by letter) ---------------- */
  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    el.innerHTML = `
      <footer class="ft" data-tone="dark">
        <div class="wrap ft-grid">
          <div><span class="label">(Studio)</span><p>${SITE.tagline} Led by ${SITE.leader.name} in ${SITE.leader.location}.</p></div>
          <div><span class="label">(Stacks)</span><ul>${STACKS.map((s) => `<li><a href="/${s.slug}/">${s.title}</a></li>`).join("")}</ul></div>
          <div><span class="label">(Contact)</span><ul>
            <li><a href="/contact/#contact-form">Start a project →</a></li>
            <li><a href="tel:${SITE.contact.tel}">Call ${SITE.contact.phone}</a></li>
            <li><a href="mailto:${SITE.contact.email}">${SITE.contact.email}</a></li>
            <li><a href="https://www.freelancer.com/u/floatingfish29" target="_blank" rel="noopener">Hire on Freelancer ↗</a></li>
            <li>${SITE.contact.location} · <time data-clock>--:--</time></li></ul></div>
          <a class="ft-top link-u" href="#top">Back to top ↑</a>
        </div>
        <div class="ft-mark" aria-hidden="true" id="ft-mark">lovethislife.</div>
        <div class="wrap ft-bottom"><span>© ${new Date().getFullYear()} lovethislife studio</span><span>${SITE.domain}</span><span>Software engineering · LA</span></div>
      </footer>`;
    const mark = $("#ft-mark");
    const chars = splitChars(mark);
    if (motion) G.from(chars, { yPercent: 100, rotationX: -80, transformPerspective: 800, duration: 1.4, ease: "expo.out", stagger: 0.04, scrollTrigger: { trigger: mark, start: "top 95%", once: true } });
  }

  /* ---------------- opening: "compile" — the source drains line by line into the wordmark,
     a render scan resolves the glyphs into type, then the 12-column grid lifts away ---------------- */
  const PL_SRC = `import { scope, compile, ship } from "@lovethislife/core";
import { agents } from "./ai/agents";

const stacks = ["web", "mobile", "commerce", "automation", "server", "iot"];

export default async function build(brief) {
  const plan = await scope(brief, { budget: brief.budget, weeks: 6 });
  for (const stack of stacks) {
    await compile(stack, { tests: true, a11y: "AA", lighthouse: 98 });
  }
  const store = await commerce.sync({ catalog: plan.skus, tax: "auto" });
  await agents.run("support", { evals: 0.98, handoff: "human" });
  return ship(plan, { regions: ["us-west", "eu-central"], uptime: 0.9999 });
}

export const api = router()
  .get("/v1/looks", cache("5m"), looks.list)
  .post("/v1/cart", auth(), cart.add)
  .post("/v1/orders", auth(), stripe.checkout)
  .put("/v1/devices/:id", mqtt.publish);

function render({ hero, grid }) {
  return <Layout cols={12}><Hero {...hero} /><Grid items={grid} /></Layout>;
}`;
  function preloader(done) {
    const pl = $("#pl");
    const finish = () => { root.classList.remove("is-loading"); done(); };
    if (!pl) return finish();
    const forced = /[?&]intro\b/.test(location.search);
    if (!motion || (sessionStorage.getItem("ltl-seen") && !forced)) { pl.remove(); return finish(); }
    sessionStorage.setItem("ltl-seen", "1");
    const S = STACKS.slice(0, 6), word = "lovethislife";
    const W = innerWidth, H = innerHeight, small = W < 760, ncol = small ? 6 : 12;
    pl.innerHTML = `
      <div class="pl-cols">${Array.from({ length: ncol }, (_, i) => `<i class="pl-col"><span>${pad(i + 1, 2)}</span></i>`).join("")}</div>
      <canvas class="pl-cv"></canvas>
      <div class="pl-word" aria-hidden="true"><span class="pl-word-in">${[...word].map((c) => `<b>${c}</b>`).join("")}<b class="pl-dot">.</b><i class="pl-base"></i></span></div>
      <div class="pl-done"><em>✓</em> build passed · ${S.length} stacks · 0 errors</div>
      <div class="pl-hud">
        <div class="pl-row"><span class="pl-term"><em>$</em> <span class="pl-type"></span><u></u></span><span>Software studio — Los Angeles</span></div>
        <div class="pl-row pl-row--foot">
          <span class="pl-num"><b data-pl-count>000</b><small>%</small></span>
          <span class="pl-ticker"><span class="pl-tick">${S.map((s, i) => `<i><em>✓</em>${s.short}<small>${180 + ((i * 137) % 420)}ms</small></i>`).join("")}<i>Ready to ship</i></span></span>
          <span class="pl-line"><i data-pl-bar></i></span>
        </div>
      </div>`;
    const cv = $(".pl-cv", pl), ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    const cols = $$(".pl-col", pl), wordIn = $(".pl-word-in", pl), letters = $$(".pl-word b", pl), doneEl = $(".pl-done", pl);
    const count = $("[data-pl-count]", pl), bar = $("[data-pl-bar]", pl), type = $(".pl-type", pl), tick = $(".pl-tick", pl);
    const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    // the editor: one or two panes of source, syntax-classed per character (0 plain · 1 keyword · 2 string)
    const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    const fsE = small ? 11 : 13, lh = Math.round(fsE * 1.62);
    ctx.font = `500 ${fsE}px ${MONO}`;
    const cw = ctx.measureText("M").width;
    const panes = W > 1100 ? 2 : 1, paneW = W / panes, top = small ? 74 : 92, rows = Math.max(8, Math.floor((H - (small ? 118 : 150) - top) / lh));
    const src = PL_SRC.split("\n"), KW = /\b(import|from|const|export|default|async|function|await|for|of|return)\b/g;
    const chars = [], gutter = [];
    for (let pn = 0; pn < panes; pn++) {
      const gx = pn * paneW + (small ? 14 : 36), x0 = gx + cw * 4, maxC = Math.floor((paneW - (x0 - pn * paneW) - 16) / cw);
      for (let r = 0; r < rows; r++) {
        const ln = (r + pn * 12) % src.length, line = src[ln], cls = new Array(line.length).fill(0);
        gutter.push([x0 - cw * 1.5, top + r * lh + lh * 0.68, String(ln + 1)]);
        let m; KW.lastIndex = 0;
        while ((m = KW.exec(line))) for (let j = m.index; j < m.index + m[0].length; j++) cls[j] = 1;
        for (let j = 0, q = false; j < line.length; j++) { if (line[j] === '"') { cls[j] = 2; q = !q; } else if (q) cls[j] = 2; }
        for (let j = 0; j < Math.min(line.length, maxC); j++) if (line[j] !== " ") chars.push({ x: x0 + j * cw + cw / 2, y: top + r * lh + lh / 2, ch: line[j], k: cls[j], row: r, col: j });
      }
    }
    // glyph atlas: every character in three inks, so each frame is only drawImage calls
    const FLICK = [..."{}()<>/=;:01+*#$"];
    const glyphs = [...new Set(chars.map((c) => c.ch).concat(FLICK))], gi = new Map(glyphs.map((g, i) => [g, i]));
    const INK = ["#f5f5f3", "#ff2e43", "rgba(245,245,243,.5)"], CS = 32;
    const at = document.createElement("canvas"), ax = at.getContext("2d");
    at.width = glyphs.length * CS; at.height = INK.length * CS;
    ax.font = `600 ${CS * 0.74}px ${MONO}`; ax.textAlign = "center"; ax.textBaseline = "middle";
    INK.forEach((c, r) => { ax.fillStyle = c; glyphs.forEach((g, i) => ax.fillText(g, i * CS + CS / 2, r * CS + CS / 2 + 1)); });
    const flick = FLICK.map((g) => gi.get(g));

    // timing (seconds)
    const T0 = 0.35, SPAN = 0.7, SCAN0 = 2.35, SCAN1 = 2.95, EXIT = 3.3;
    const lineT = (row, col) => T0 + (row / rows) * SPAN + (col / 90) * 0.12;
    let P = [], rest = [], box = null, wr = null, gs = 6, base = 0;

    // sample the real wordmark (DOM letter positions + baseline probe) into target points
    const setup = () => {
      const fs = parseFloat(getComputedStyle(wordIn).fontSize);
      base = $(".pl-base", pl).getBoundingClientRect().top;
      const rects = letters.map((b) => b.getBoundingClientRect());
      wr = wordIn.getBoundingClientRect();
      const x0 = Math.floor(rects[0].left) - 6, x1 = Math.ceil(rects[rects.length - 1].right) + 6;
      const y0 = Math.floor(base - fs), y1 = Math.ceil(base + fs * 0.3);
      box = [x0, y0, x1, y1];
      const oc = document.createElement("canvas"), o = oc.getContext("2d", { willReadFrequently: true });
      oc.width = x1 - x0; oc.height = y1 - y0;
      o.font = `800 ${fs}px "Inter Tight", "Helvetica Neue", Arial, sans-serif`;
      letters.forEach((b, i) => { o.fillStyle = i === letters.length - 1 ? "#f00" : "#fff"; o.fillText(b.textContent, rects[i].left - x0, base - y0); });
      const d = o.getImageData(0, 0, oc.width, oc.height).data;
      let area = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 128) area++;
      const want = Math.min(small ? 950 : 2800, chars.length), step = Math.max(2, Math.sqrt(area / want));
      let pts = [];
      for (let y = step / 2; y < oc.height; y += step) for (let x = step / 2; x < oc.width; x += step) {
        const k = ((y | 0) * oc.width + (x | 0)) * 4;
        if (d[k + 3] > 128) pts.push({ x: x0 + x, y: y0 + y, red: d[k + 1] < 100 });
      }
      for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
      pts = pts.slice(0, Math.min(pts.length, chars.length)).sort((a, b) => a.x - b.x);
      gs = step * 1.32;
      const n = pts.length, used = new Set();
      P = pts.map((t, i) => {
        const ci = Math.floor((i * chars.length) / n), c = chars[ci], bend = (Math.random() - 0.5) * 0.8;
        used.add(ci);
        return { sx: c.x, sy: c.y, tx: t.x, ty: t.y, cx: (c.x + t.x) / 2 - (t.y - c.y) * bend, cy: (c.y + t.y) / 2 + (t.x - c.x) * bend,
          g: gi.get(c.ch), k: c.k, tk: t.red ? 1 : 0, d: lineT(c.row, c.col) + Math.random() * 0.08, dur: 0.7 + Math.random() * 0.25, ph: Math.random() * 6.28 };
      });
      rest = chars.filter((_, i) => !used.has(i)).map((c) => ({ x: c.x, y: c.y, g: gi.get(c.ch), k: c.k, d: lineT(c.row, c.col) }));
      doneEl.style.top = `${base + fs * 0.34}px`;
    };

    const st = { c: 0 };
    let mx = -1e4, my = -1e4, clip = "";
    pl.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
    const draw = (g, k, x, y, s, a) => { if (a > 0.01) { ctx.globalAlpha = a; ctx.drawImage(at, g * CS, k * CS, CS, CS, x - s / 2, y - s / 2, s, s); } };
    const render = () => {
      const c = st.c, fin = clamp(c / 0.4);
      ctx.clearRect(0, 0, W, H);
      if (c > EXIT + 0.1) return;
      // the line being compiled
      if (c > T0 && c < T0 + SPAN + 0.15) {
        const r = Math.min(rows - 1, Math.floor(((c - T0) / SPAN) * rows));
        ctx.fillStyle = "#d0112b"; ctx.globalAlpha = 0.08; ctx.fillRect(0, top + r * lh, W, lh);
        ctx.globalAlpha = 0.9; ctx.fillRect(0, top + r * lh, 2, lh);
      }
      const ga = 0.24 * fin * (1 - clamp((c - 1.1) / 0.5));
      if (ga > 0) {
        ctx.globalAlpha = ga; ctx.fillStyle = "#f5f5f3"; ctx.font = `500 ${fsE}px ${MONO}`; ctx.textAlign = "right";
        for (const [x, y, t] of gutter) ctx.fillText(t, x, y);
      }
      for (const s of rest) draw(s.g, s.k, s.x, s.y, fsE, 0.34 * fin * (1 - clamp((c - s.d) / 0.3)));
      const scanX = box && c >= SCAN0 ? box[0] - 50 + (box[2] - box[0] + 100) * io(clamp((c - SCAN0) / (SCAN1 - SCAN0))) : -1e4;
      const shimmer = c > 1.9 && c < SCAN1;
      for (const p of P) {
        const lt = clamp((c - p.d) / p.dur), e = io(lt), u = 1 - e;
        let x = u * u * p.sx + 2 * u * e * p.cx + e * e * p.tx, y = u * u * p.sy + 2 * u * e * p.cy + e * e * p.ty, a, s;
        if (lt === 0) { a = 0.34 * fin; s = fsE; } else { a = 0.34 + 0.66 * clamp(lt * 2); s = fsE + (gs - fsE) * e; }
        if (lt > 0.6) {
          const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
          if (d2 < 8100) { const d = Math.sqrt(d2) || 1, f = ((90 - d) / 90) * 26; x += (dx / d) * f; y += (dy / d) * f; }
        }
        if (lt === 1 && shimmer && Math.random() < 0.025) p.g = flick[(Math.random() * flick.length) | 0];
        if (x < scanX) a *= Math.max(0, 1 - (scanX - x) / 46);
        draw(p.g, lt > 0.55 ? p.tk : p.k, x, y, s, a);
      }
      // render scan: a red beam with a trail, resolving glyphs into the real type behind it
      if (box && c >= SCAN0) {
        const la = 1 - clamp((c - SCAN1) / 0.18);
        if (la > 0) {
          const yA = box[1] - 24, yB = box[3] + 24, gr = ctx.createLinearGradient(scanX - 140, 0, scanX, 0);
          gr.addColorStop(0, "rgba(208,17,43,0)"); gr.addColorStop(1, "rgba(208,17,43,.3)");
          ctx.globalAlpha = la; ctx.fillStyle = gr; ctx.fillRect(scanX - 140, yA, 140, yB - yA);
          ctx.fillStyle = "#ff2e43"; ctx.fillRect(scanX - 1, yA - 18, 2, yB - yA + 36);
          const flip = scanX > W - 110; ctx.font = `500 10px ${MONO}`; ctx.textAlign = flip ? "right" : "left"; ctx.fillText(`render x:${Math.round(scanX)}`, scanX + (flip ? -8 : 8), yA - 8);
        }
        const nc = c >= SCAN1 ? "none" : `inset(-30% ${(clamp((wr.right - scanX) / wr.width) * 100).toFixed(2)}% -30% -5%)`;
        if (nc !== clip) wordIn.style.clipPath = clip = nc;
      }
    };

    G.set(wordIn, { clipPath: "inset(-30% 100% -30% -5%)" });
    clip = wordIn.style.clipPath;
    G.set(letters, { transformOrigin: "50% 100% -30px" });
    let called = false;
    // boot work (ScrollTrigger refresh, image decode) can stall the thread; with lag smoothing off for
    // Lenis the intro would jump ahead, so smooth lag during the opening and restore it after
    G.ticker.lagSmoothing(250, 33);
    const go = () => { if (!called) { called = true; G.ticker.lagSmoothing(0); pl.style.pointerEvents = "none"; finish(); } };
    const cmd = `ltl build --prod --stacks ${S.length}`, t = { n: 0 }, cn = { v: 0 };
    const tl = G.timeline({ paused: true });
    tl.to(st, { c: EXIT + 0.6, duration: EXIT + 0.6, ease: "none" }, 0)
      .to(t, { n: cmd.length, duration: 0.6, ease: "none", onUpdate: () => (type.textContent = cmd.slice(0, Math.round(t.n))) }, 0.05)
      .to(cn, { v: 100, duration: SCAN1 - 0.3, ease: "power1.inOut", onUpdate: () => { count.textContent = pad(cn.v, 3); bar.style.transform = `scaleX(${cn.v / 100})`; } }, 0.2);
    S.forEach((_, i) => tl.to(tick, { yPercent: -(100 / (S.length + 1)) * (i + 1), duration: 0.35, ease: "power3.inOut" }, 0.5 + i * ((SCAN0 - 0.6) / S.length)));
    tl.fromTo(doneEl, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "expo.out" }, SCAN1 - 0.1)
      .add(() => pl.classList.add("is-lift"), EXIT)
      .to(letters, { yPercent: -120, rotationX: 80, autoAlpha: 0, duration: 0.6, stagger: 0.025, ease: "power3.in" }, EXIT)
      .to([doneEl, $(".pl-hud", pl), cv], { autoAlpha: 0, duration: 0.3 }, EXIT)
      .add(go, EXIT + 0.3)
      // the grid deploys: columns lift from the centre out, each with a red hem
      .to(cols, { yPercent: -100, duration: 1, ease: "expo.inOut", stagger: { each: 0.04, from: "center" } }, EXIT + 0.15)
      .add(() => { G.ticker.remove(render); pl.remove(); });
    let started = false;
    const start = () => { if (started) return; started = true; setup(); G.ticker.add(render); requestAnimationFrame(() => tl.play()); };
    const fonts = document.fonts && document.fonts.load ? document.fonts.load('800 100px "Inter Tight"') : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 900))]).catch(() => {}).then(start);
    // skip on click / key, and a background-tab safety net
    const skip = () => { if (tl.time() < EXIT) tl.seek(EXIT); };
    pl.addEventListener("click", skip);
    addEventListener("keydown", skip, { once: true });
    setTimeout(() => { if (!called) { start(); tl.progress(1); } }, 10000);
  }

  /* ================= HOME: hero ================= */
  function heroSetup() {
    const hero = $(".hero");
    if (!hero) return () => {};
    lazyVideo($("#hero-video"), ED.heroVideo);
    const lines = $$(".hero-line", hero);
    const chars = lines.flatMap((l) => splitChars(l));
    if (!motion) return () => {};
    G.set(chars, { yPercent: 110, rotationX: -95, transformOrigin: "50% 100% -0.3em", transformPerspective: 900 });
    G.set($$(".hero-fade", hero), { autoAlpha: 0, y: 20 });
    G.set($(".hero-rule", hero), { scaleX: 0 });

    const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
    G.to($(".hero-line--1", hero), { xPercent: -4, ease: "none", scrollTrigger: st });
    G.to($(".hero-line--2", hero), { xPercent: 5, ease: "none", scrollTrigger: st });
    G.to($(".hero-line--3", hero), { xPercent: -2, ease: "none", scrollTrigger: st });
    G.to($(".hero-title", hero), { yPercent: 22, autoAlpha: 0.2, ease: "none", scrollTrigger: st });
    G.to($(".hero-video video", hero), { scale: 1.25, yPercent: 12, ease: "none", scrollTrigger: st });

    // returned: play intro after the preloader
    return () =>
      G.timeline({ delay: 0.1 })
        .to(chars, { yPercent: 0, rotationX: 0, duration: 1.8, stagger: { each: 0.035 }, ease: "expo.out" })
        .to($(".hero-rule", hero), { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0.3)
        .to($$(".hero-fade", hero), { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.08, ease: "expo.out" }, 0.6);
  }

  /* ---- velocity marquee ---- */
  function marquee() {
    const mq = $("#mq"), track = $("#mq-track");
    if (!mq || !track) return;
    const words = ["Full Stack", "SaaS", "iOS", "Android", "Shopify", "AI Agents", "Automation", "Kubernetes", "IoT", "Embedded", "Data"];
    const row = (h) => `<div class="mq-row" ${h ? 'aria-hidden="true"' : ""}>${words.map((w, i) => `<span class="mq-word ${i % 2 ? "mq-word--it" : ""}">${w}<i>✦</i></span>`).join("")}</div>`;
    track.innerHTML = row() + row(1);
    if (!motion) return;
    let x = 0, dir = -1, boost = 0, active = false;
    ST.create({
      trigger: mq, start: "top bottom", end: "bottom top",
      onToggle: (s) => (active = s.isActive),
      onUpdate: (s) => { dir = s.direction === 1 ? -1 : 1; boost = Math.min(Math.abs(s.getVelocity()) / 220, 12); },
    });
    G.ticker.add((t, dt) => {
      if (!active) return;
      boost *= 0.92;
      x += dir * (0.012 + 0.02 * boost) * (dt / 16.67);
      if (x <= -50) x += 50;
      if (x > 0) x -= 50;
      G.set(track, { xPercent: x });
    });
    G.from(mq, { rotate: -2.5, yPercent: 30, ease: "none", scrollTrigger: { trigger: mq, start: "top bottom", end: "top 40%", scrub: true } });
  }

  function stats() {
    const el = $("#home-stats");
    if (!el) return;
    const tools = new Set(STACKS.flatMap((s) => s.tools)).size;
    // checkable figures: Christina's Freelancer Recap (shown in full on the contact page)
    const R = (SITE.freelancer && SITE.freelancer.recap) || {};
    const data = [[STACKS.length, "", "Engineering stacks"], [tools, "+", "Tools in rotation"]];
    if (R.wins) data.push([R.wins, "", `Projects won on Freelancer, ${R.year}`]);
    if (R.milestones) data.push([R.milestones, "", `Milestones paid, ${R.year}`]);
    el.innerHTML = data.map(([n, sup, l]) => `<div class="stat"><strong><b data-count="${n}">${pad(motion ? 0 : n)}</b>${sup ? `<sup>${sup}</sup>` : ""}</strong><span>${l}</span></div>`).join("");
    if (!motion) return;
    $$("[data-count]", el).forEach((b) => {
      const o = { v: 0 };
      G.to(o, { v: Number(b.dataset.count), duration: 2, ease: "power3.out", onUpdate: () => (b.textContent = pad(o.v)), scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
    G.from($$(".stat", el), { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  }

  /* ================= HOME: stack rows + 3D follow card ================= */
  function stackRows() {
    const el = $("#home-stacks");
    if (!el) return;
    el.innerHTML = STACKS.map((s, i) => `
      <a class="row" href="/${s.slug}/" data-i="${i}">
        <span class="row-num">(${pad(i + 1)})</span>
        <span class="row-title">${accent(s.title)}</span>
        <span class="row-tag">${s.tagline}</span>
        <span class="row-meta">${s.tools.length} tools</span>
        <span class="row-arrow" aria-hidden="true">→</span>
        <img class="row-thumb" src="${s.image}" alt="" loading="lazy" />
      </a>`).join("");
    if (motion) G.from($$(".row", el), { y: 60, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    if (!motion || !finePointer) return;

    const follow = document.createElement("div");
    follow.className = "follow";
    follow.setAttribute("aria-hidden", "true");
    follow.innerHTML = `<div class="follow-card">${STACKS.map((s) => `<video muted loop playsinline preload="none" poster="${s.image}" data-src="${s.video}"></video>`).join("")}</div>`;
    document.body.appendChild(follow);
    const card = $(".follow-card", follow);
    const vids = $$("video", follow);
    const xTo = G.quickTo(follow, "x", { duration: 0.6, ease: "power3" });
    const yTo = G.quickTo(follow, "y", { duration: 0.6, ease: "power3" });
    const rTo = G.quickTo(card, "rotationY", { duration: 0.8, ease: "power3" });
    const zTo = G.quickTo(card, "rotationZ", { duration: 0.8, ease: "power3" });
    let lx = 0;
    el.addEventListener("pointermove", (e) => {
      const w = follow.offsetWidth, h = follow.offsetHeight;
      xTo(e.clientX - w / 2); yTo(e.clientY - h / 2);
      const v = e.clientX - lx; lx = e.clientX;
      rTo(G.utils.clamp(-25, 25, v * 1.2)); zTo(G.utils.clamp(-8, 8, v * 0.4));
    });
    $$(".row", el).forEach((row) =>
      row.addEventListener("pointerenter", (e) => {
        if (!follow.classList.contains("on")) { G.set(follow, { x: e.clientX - follow.offsetWidth / 2, y: e.clientY - follow.offsetHeight / 2 }); lx = e.clientX; }
        vids.forEach((v, i) => {
          const on = i === Number(row.dataset.i);
          v.classList.toggle("on", on);
          if (on) { if (!v.src) v.src = videoSrc(v.dataset.src); v.play().catch(() => {}); } else v.pause();
        });
        follow.classList.add("on");
      }),
    );
    el.addEventListener("pointerleave", () => { follow.classList.remove("on"); vids.forEach((v) => v.pause()); });
  }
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
  /* ================= CONTACT: Freelancer credential card, seal and badges ================= */
  // official Freelancer.com badge artwork, exactly as shown on her profile
  const BADGE_ICON = {
    preferred: `<img src="/images/fl-preferred.svg" alt="" />`,
    verified: `<img src="/images/fl-verified.svg" alt="" />`,
    shareholder: `<img src="/images/fl-shareholder.svg" alt="" />`,
  };
  function contactPage() {
    const FL = SITE.freelancer;
    const root$ = $("#fl-root");
    if (!FL || !root$) return;
    const stars = (r) => `<span class="fl-stars" style="--r:${(r / 5) * 100}%" aria-label="${r} out of 5"><i>★★★★★</i><b>★★★★★</b></span>`;
    // the front face is drawn twice: a dim "ghost" print, and a vivid print seen only through a
    // Freelancer-logo-shaped window that follows the pointer (and drifts on its own when idle)
    const frontInfo = `
            <div class="fl-row"><span class="fl-logo"><img src="/images/fl-logo.svg" alt="" />freelancer</span><span class="fl-pref">${BADGE_ICON.preferred}Preferred</span></div>
            <div class="fl-id"><span class="label">Verified freelancer</span><b>${FL.name}</b><span class="fl-user">@${FL.username}</span><em>“${FL.tagline}”</em></div>
            <div class="fl-row fl-bottom"><span>${stars(FL.rating)} <b class="fl-rate">${FL.rating.toFixed(1)}</b> · Top ${FL.top}%</span><span>${FL.location}</span></div>`;
    root$.innerHTML = `
      <div class="fl-card-wrap" id="fl-card-wrap">
        <i class="fl-cast" aria-hidden="true"><i></i></i>
        <i class="fl-ground" aria-hidden="true"><i></i></i>
        <div class="fl-card" id="fl-card" tabindex="0" aria-label="Freelancer profile card — click to flip">
          <div class="fl-face fl-front">
            <i class="fl-mark" aria-hidden="true"></i>
            <div class="fl-layer fl-ghost">${frontInfo}</div>
            <i class="fl-lsh" aria-hidden="true"><i></i></i>
            <div class="fl-layer fl-reveal" aria-hidden="true">${frontInfo}</div>
            <i class="fl-glare"></i>
          </div>
          <div class="fl-face fl-back">
            <i class="fl-foil"></i>
            <span class="label">Track record · Freelancer.com</span>
            <ul class="fl-checks">${["Identity verified", "Payment verified", "Phone verified", "Email verified", "Preferred Freelancer SLA", "Foundation Shareholder"].map((t) => `<li>${t}</li>`).join("")}</ul>
            <div class="fl-row fl-bottom"><span>Top ${FL.top}% on Freelancer</span><span>${FL.onTime}% on time</span></div>
          </div>
        </div>
        <span class="fl-hint">${finePointer ? "Move to reveal · click to flip" : "Tap to flip"}</span>
      </div>
      <div class="fl-copy">
        <span class="label">(i) — Hire on Freelancer</span>
        <h2 class="h2" data-words>A <em>preferred</em> freelancer, verified twice over.</h2>
        <p class="fl-lead">Christina works through Freelancer.com, so every project is covered by milestone payments, a written scope and a public track record. Start there, or send a brief below.</p>
        <ul class="fl-badges">${FL.badges.map((b) => `<li class="fl-badge fl-badge--${b.key}"><span class="fl-badge-ico">${BADGE_ICON[b.key]}</span><span><b>${b.name}</b><small>${b.note}</small></span></li>`).join("")}</ul>
        <div class="fl-stats">${[[FL.rating, "", "Rating", 1, "", 0], [FL.top, "%", "Of all freelancers", 0, "Top ", 100], [FL.onTime, "%", "On time", 0, "", 0], [FL.onBudget, "%", "On budget", 0, "", 0]].map(([n, u, l, d, pre, from]) => `<div><strong>${pre ? `<i class="fl-pre">${pre}</i>` : ""}<b data-fl-count="${n}" data-from="${from}" data-dec="${d}">${(motion ? from : n).toFixed(d)}</b>${u}</strong><span>${l}</span></div>`).join("")}</div>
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
    if (seal) seal.innerHTML = `<svg viewBox="0 0 200 200"><defs><path id="fl-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#fl-ring">Preferred ✦ Verified ✦ Top ${FL.top}% ✦ ${FL.rating.toFixed(1)} ★ ✦ </textPath></text></svg><a class="fl-seal-core" href="${FL.url}" target="_blank" rel="noopener" aria-label="Open Freelancer profile">${BADGE_ICON.preferred}<span>${FL.rating.toFixed(1)}<i>★</i></span></a>`;

    reviews(FL);
    recap(FL);

    const card = $("#fl-card"), wrap = $("#fl-card-wrap");
    const flip = () => card.classList.toggle("is-flipped");
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    // logo window: L = window centre in card fractions; drives the mask, its shadow and the cast logo
    const L = { x: 0.62, y: 0.5 }, cast = $(".fl-cast", wrap);
    const paint = () => {
      const w = card.offsetWidth, h = card.offsetHeight, s = w * 0.66;
      card.style.setProperty("--ls", `${s}px`);
      card.style.setProperty("--lx", `${L.x * w - s / 2}px`);
      card.style.setProperty("--ly", `${L.y * h - s / 2}px`);
      card.style.setProperty("--mx", `${L.x * 100}%`); card.style.setProperty("--my", `${L.y * 100}%`); card.style.setProperty("--ang", `${L.x * 220 + L.y * 120}deg`);
      if (motion) G.set(cast, { x: -(L.x - 0.5) * 110, y: -(L.y - 0.5) * 60 + 20, z: -160, rotation: (L.x - 0.5) * -12 });
    };
    paint();
    window.addEventListener("resize", paint);
    if (!motion) return;
    const idle = G.timeline({ repeat: -1, defaults: { duration: 2.6, ease: "sine.inOut" }, onUpdate: paint })
      .to(L, { x: 0.3, y: 0.35 }).to(L, { x: 0.55, y: 0.7 }).to(L, { x: 0.78, y: 0.3 }).to(L, { x: 0.62, y: 0.5 });
    {
      const rx = G.quickTo(wrap, "rotationX", { duration: 0.9, ease: "power3" }), ry = G.quickTo(wrap, "rotationY", { duration: 0.9, ease: "power3" });
      const lx = G.quickTo(L, "x", { duration: 0.5, ease: "power3", onUpdate: paint }), ly = G.quickTo(L, "y", { duration: 0.5, ease: "power3", onUpdate: paint });
      const mouse = (e) => e.pointerType === "mouse" || e.pointerType === "pen";
      wrap.addEventListener("pointerenter", (e) => { if (mouse(e)) idle.pause(); });
      wrap.addEventListener("pointermove", (e) => {
        if (!mouse(e)) return;
        idle.pause();
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ry((x - 0.5) * 18); rx(-(y - 0.5) * 12);
        lx(G.utils.clamp(-0.1, 1.1, card.classList.contains("is-flipped") ? 1 - x : x)); ly(G.utils.clamp(-0.1, 1.1, y));
      });
      wrap.addEventListener("pointerleave", (e) => { if (!mouse(e)) return; rx(0); ry(0); G.delayedCall(1.2, () => { if (!wrap.matches(":hover")) G.to(L, { x: 0.62, y: 0.5, duration: 1.2, ease: "power2.inOut", onUpdate: paint, onComplete: () => idle.restart() }); }); });
    }
    G.fromTo(wrap, { rotationY: -70, rotationX: 24, y: 120, autoAlpha: 0 }, { rotationY: 0, rotationX: 0, y: 0, autoAlpha: 1, duration: 1.8, ease: "expo.out", delay: 0.3, scrollTrigger: { trigger: root$, start: "top 85%", once: true } });
    G.fromTo($$(".fl-badge", root$), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.2, stagger: 0.12, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: $(".fl-badges", root$), start: "top 92%", once: true } });
    $$("[data-fl-count]", root$).forEach((b) => {
      const o = { v: +b.dataset.from || 0 }, n = +b.dataset.flCount, d = +b.dataset.dec;
      G.to(o, { v: n, duration: 2.2, ease: "power3.out", onUpdate: () => (b.textContent = o.v.toFixed(d)), scrollTrigger: { trigger: b, start: "top 90%", once: true } });
    });
    G.fromTo($$(".fl-stars b", root$), { clipPath: "inset(0 100% 0 0)" }, { clipPath: `inset(0 ${100 - (FL.rating / 5) * 100}% 0 0)`, duration: 2, ease: "power2.out", delay: 0.9 });
    if (seal) G.to(seal, { rotation: 200, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 1 } });
  }

  /* ---- Freelancer Recap: both sides of her card, fanned like a fresh pull — tilt for foil, click to swap ---- */
  function recap(FL) {
    const host = $("#fl-recap"), R = FL.recap;
    if (!host || !R) return;
    const sides = [
      ["front", `Front of Christina's Freelancer Recap ${R.year} card: ${R.title}, ${R.wins} wins, ${R.countries} countries`],
      ["back", `Back of the card: ${R.wins} won, ${R.countries} countries, top skill ${R.topSkill}, fastest bid ${R.fastest.toLowerCase()}, ${R.milestones} milestones paid, profile note “${R.note}”`],
    ];
    host.innerHTML = `
      <div class="rc-copy">
        <span class="label">(iii) — Freelancer Recap ${R.year}</span>
        <h2 class="h2" data-words>Only ${R.rarity} freelancers <em>earned this card.</em></h2>
        <p class="rc-lead">Freelancer.com's ${R.year} Recap named Christina <b>“${R.title}”</b> — the card for a year of five-star work.</p>
        <dl class="rc-stats">${[[R.wins, "Wins"], [R.countries, "Countries"], [R.milestones, "Milestones paid"]].map(([n, l]) => `<div><dt>${l}</dt><dd data-rc-count="${n}">${motion ? 0 : n}</dd></div>`).join("")}</dl>
        <ul class="rc-facts"><li><span>Top skill</span><b>${R.topSkill}</b></li><li><span>Fastest bid</span><b>${R.fastest}</b></li></ul>
        <blockquote class="rc-note"><span class="label">Profile note</span><p>“${R.note}”</p></blockquote>
        <small class="fl-asof">From Christina's Freelancer Recap ${R.year} · stats ${R.period}</small>
      </div>
      <div class="rc-stage" id="rc-stage" tabindex="0" role="button" aria-label="Freelancer Recap card — press to show the other side">
        <i class="rc-glow" aria-hidden="true"></i>
        <div class="rc-tilt">${sides.map(([k, alt]) => `<figure class="rc-card rc-card--${k}"><img src="${R[k]}" alt="${alt}" width="518" height="726" loading="lazy" /><i class="rc-holo" aria-hidden="true"></i><i class="rc-shine" aria-hidden="true"></i></figure>`).join("")}</div>
        <span class="rc-hint">${finePointer ? "Tilt to catch the foil · click to swap sides" : "Tap to swap sides"}</span>
      </div>`;
    const stage = $("#rc-stage"), tilt = $(".rc-tilt", host), cards = $$(".rc-card", host);
    let order = [0, 1], busy = false;
    const under = () => (window.innerWidth < 900 ? "20%" : "30%");
    const poses = () => [{ x: "0%", y: 0, rotation: -3, scale: 1, zIndex: 2 }, { x: under(), y: -16, rotation: 7, scale: 0.93, zIndex: 1 }];
    const place = (instant) => order.forEach((c, k) => (instant || !motion ? G.set(cards[c], poses()[k]) : G.to(cards[c], { ...poses()[k], duration: 0.9, ease: "expo.out" })));
    const swap = () => {
      if (busy) return;
      const top = cards[order[0]];
      order = [order[1], order[0]];
      if (!motion) return place(true);
      busy = true;
      G.timeline({ onComplete: () => (busy = false) })
        .to(top, { x: "-58%", y: 30, rotation: -16, duration: 0.38, ease: "power2.in" })
        .add(() => { G.set(top, { zIndex: 0 }); place(); });
    };
    place(true);
    window.addEventListener("resize", () => place(true));
    stage.addEventListener("click", swap);
    stage.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); swap(); } });
    // foil position (CSS vars) — follows a mouse, drifts on its own otherwise
    const F = { x: 30, y: 25 };
    const foil = () => { stage.style.setProperty("--px", `${F.x}%`); stage.style.setProperty("--py", `${F.y}%`); };
    foil();
    if (!motion) return;
    const drift = G.timeline({ repeat: -1, yoyo: true, defaults: { duration: 3.2, ease: "sine.inOut" }, onUpdate: foil }).to(F, { x: 75, y: 70 }).to(F, { x: 40, y: 85 });
    if (finePointer) {
      const rx = G.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3" }), ry = G.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3" });
      stage.addEventListener("pointermove", (e) => {
        drift.pause();
        const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ry((x - 0.5) * 22); rx(-(y - 0.5) * 16);
        F.x = x * 100; F.y = y * 100; foil();
      });
      stage.addEventListener("pointerleave", () => { rx(0); ry(0); drift.resume(); });
    }
    G.fromTo(cards, { y: 260, rotation: (i) => (i ? 24 : -18), autoAlpha: 0 }, { y: (i) => poses()[i].y, rotation: (i) => poses()[i].rotation, autoAlpha: 1, duration: 1.6, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: stage, start: "top 85%", once: true } });
    $$("[data-rc-count]", host).forEach((d) => {
      const o = { v: 0 }, n = +d.dataset.rcCount;
      G.to(o, { v: n, duration: 2, ease: "power3.out", onUpdate: () => (d.textContent = Math.round(o.v)), scrollTrigger: { trigger: d, start: "top 92%", once: true } });
    });
  }

  /* ---- Client reviews: a fanned deck of editorial quote cards ---- */
  function reviews(FL) {
    const host = $("#fl-reviews"), T = FL.testimonials || [];
    if (!host || !T.length) return;
    const pad = (n) => String(n).padStart(2, "0");
    const initials = (w) => w.replace(/[^A-Za-z ]/g, "").trim().split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
    host.innerHTML = `
      <div class="rv-head">
        <span class="label">(ii) — Client reviews</span>
        <h2 class="h2" data-words>Five stars, <em>in their words.</em></h2>
        <div class="rv-score"><b>${FL.rating.toFixed(1)}</b><span><i>★★★★★</i><small>Rated in the top ${FL.top}% of freelancers on Freelancer.com</small></span></div>
        <div class="rv-nav">
          <button class="rv-btn" type="button" data-rv="-1" aria-label="Previous review">←</button>
          <span class="rv-count"><b>01</b> / ${pad(T.length)}</span>
          <button class="rv-btn" type="button" data-rv="1" aria-label="Next review">→</button>
        </div>
        <a class="rv-all" href="${FL.url}" target="_blank" rel="noopener">Read her reviews on Freelancer ↗</a>
      </div>
      <div class="rv-deck" id="rv-deck" tabindex="0" aria-roledescription="carousel" aria-label="Client reviews — click, swipe or use arrow keys">
        ${T.map((t, i) => `<figure class="rv-card rv-c${i % 4}" data-len="${t.quote.length > 300 ? "xl" : t.quote.length > 150 ? "l" : "s"}">
          <span class="rv-mark" aria-hidden="true">“</span>
          <div class="rv-top"><span class="rv-stars" aria-label="5 stars">★★★★★</span><span class="rv-tag">${t.stack}</span></div>
          <blockquote>${t.quote}</blockquote>
          <figcaption><span class="rv-av" aria-hidden="true">${initials(t.who)}</span><span class="rv-who"><b>${t.who}</b><small>${t.where} · ${t.date}</small></span><em>${t.project}</em></figcaption>
        </figure>`).join("")}
      </div>`;
    const cards = $$(".rv-card", host), n = cards.length, deck = $("#rv-deck"), count = $(".rv-count b", host);
    let cur = 0, busy = false, timer = null, stopped = false;
    const pose = (k) => ({ x: k * 26, y: k * -22, rotation: k * 3.2, scale: 1 - k * 0.045, autoAlpha: k > 3 ? 0 : 1, zIndex: n - k });
    const place = (instant) => cards.forEach((c, i) => {
      const k = (i - cur + n) % n;
      c.setAttribute("aria-hidden", k ? "true" : "false");
      if (instant || !motion) G.set(c, pose(k)); else G.to(c, { ...pose(k), duration: 0.9, ease: "expo.out" });
    });
    const go = (d) => {
      if (busy) return;
      const leaving = cards[cur];
      cur = (cur + d + n) % n;
      count.textContent = pad(cur + 1);
      if (!motion) return place(true);
      busy = true;
      const off = { x: -Math.min(520, window.innerWidth * 0.4), y: 70, rotation: -16, autoAlpha: 0 };
      if (d > 0) {
        G.to(leaving, { ...off, duration: 0.5, ease: "power3.in", onComplete: () => { G.set(leaving, { zIndex: 0 }); place(); busy = false; } });
      } else {
        G.set(cards[cur], { ...off, zIndex: n + 1 });
        place(); setTimeout(() => (busy = false), 450);
      }
    };
    const stop = () => { stopped = true; clearInterval(timer); };
    place(true);
    $$(".rv-btn", host).forEach((b) => b.addEventListener("click", () => { go(+b.dataset.rv); stop(); }));
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); stop(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); stop(); }
    });
    let sx = null, swiped = false;
    deck.addEventListener("pointerdown", (e) => { sx = e.clientX; swiped = false; });
    deck.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) { swiped = true; go(e.clientX < sx ? 1 : -1); stop(); } sx = null; });
    deck.addEventListener("click", () => { if (!swiped) { go(1); stop(); } });
    if (!motion) return;
    // autoplay while on screen, until someone interacts
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting && !stopped) timer = setInterval(() => go(1), 5200); }, { threshold: 0.4 }).observe(deck);
      deck.addEventListener("pointerenter", () => clearInterval(timer));
    }
    G.fromTo(cards, { y: 180, rotation: 14, autoAlpha: 0 }, { y: (i) => pose(i).y, rotation: (i) => pose(i).rotation, autoAlpha: (i) => pose(i).autoAlpha, duration: 1.4, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: deck, start: "top 85%", once: true } });
    const sc = $(".rv-score b", host), o = { v: 0 };
    sc.textContent = "0.0";
    G.to(o, { v: FL.rating, duration: 1.8, ease: "power3.out", onUpdate: () => (sc.textContent = o.v.toFixed(1)), scrollTrigger: { trigger: host, start: "top 80%", once: true } });
  }

  /* ================= HOME: showreel — video grows to full-bleed, clips per stack ================= */
  function reel() {
    const sec = $("#reel"), frame = $("#reel-frame");
    if (!sec || !frame) return;
    frame.innerHTML = STACKS.map((s, i) => `<video muted loop playsinline preload="none" poster="${s.image}" data-src="${s.video}" class="${i === 0 ? "on" : ""}"></video>`).join("");
    $("#reel-dots").innerHTML = STACKS.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("");
    const vids = $$("video", frame), dots = $$("#reel-dots i"), name = $("#reel-name"), title = $("[data-reel-title]");
    let cur = -1;
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      vids.forEach((v, k) => {
        v.classList.toggle("on", k === i);
        if (k === i) { if (!v.src) v.src = videoSrc(v.dataset.src); v.play().catch(() => {}); } else v.pause();
      });
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      name.textContent = STACKS[i].title;
    };
    if (!motion) { frame.style.clipPath = "none"; show(0); return; }
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (cur < 0) show(0); else vids[cur].play().catch(() => {}); } else vids.forEach((v) => v.pause()); }, { rootMargin: "200px" }).observe(sec);
    const tl = G.timeline({
      scrollTrigger: {
        trigger: $(".reel-pin", sec), start: "top top", end: `+=${(STACKS.length + 1) * 70}%`, pin: true, scrub: 1, anticipatePin: 1,
        onUpdate: (s) => { const p = G.utils.clamp(0, 0.999, (s.progress - 0.3) / 0.7); show(s.progress < 0.3 ? 0 : Math.floor(p * STACKS.length)); },
      },
    });
    tl.fromTo(frame, { clipPath: isMobile() ? "inset(25% 8% 25% 8% round 18px)" : "inset(22% 30% 22% 30% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 0.3 })
      .fromTo(title, { scale: 1 }, { scale: 2.4, autoAlpha: 0, ease: "power2.in", duration: 0.25 }, 0.05)
      .to({}, { duration: 0.7 });
  }

  /* ================= HOME: places — fly through the work in depth ================= */
  function places() {
    const sec = $("#places"), el = $("#home-places");
    if (!el || !ED.places) return;
    // the 7 places, interleaved with one framed still from each stack
    const extra = STACKS.map((s) => (s.gallery || [])[0] && { slug: s.slug, src: s.gallery[0].src, alt: s.gallery[0].title, label: s.gallery[0].title });
    const items = [];
    ED.places.forEach((p, i) => { items.push(p); if (extra[i]) items.push(extra[i]); });
    const N = items.length;
    el.innerHTML = items.map((p, i) => {
      const stack = STACKS.find((s) => s.slug === p.slug);
      return `<a class="place" href="${stack ? `/${stack.slug}/` : "/contact/"}" data-i="${i}">
        <img src="${p.src}" alt="${p.alt}" loading="lazy" />
        <span class="credit">${pad(i + 1)}</span>
        <span class="cap"><span>${stack ? stack.short : "Visit us"}</span><b>${p.label}</b></span></a>`;
    }).join("");
    const use3d = motion && !isMobile();
    sec.classList.toggle("is-3d", use3d);
    const tiles = $$(".place", el), now = $("#pz-now"), count = $("#pz-count"), bar = $("#pz-bar"), title = $("#pz-title");
    const info = (i) => { const p = items[i], st = STACKS.find((s) => s.slug === p.slug); return `<span class="label">${pad(i + 1)} — ${st ? st.short : "Studio"}</span><b>${p.label}</b>`; };
    if (!use3d) { if (motion) G.from(tiles, { clipPath: "inset(100% 0 0 0)", duration: 1.6, ease: "expo.inOut", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 85%", once: true } }); return; }
    // scatter positions around the centre (never dead-centre, so the path stays open)
    const spots = [[-0.27, -0.12], [0.26, 0.1], [-0.2, 0.16], [0.3, -0.14], [-0.33, 0.02], [0.18, 0.2], [-0.1, -0.2], [0.34, 0.02], [-0.28, 0.18], [0.12, -0.2], [-0.34, -0.1], [0.24, 0.16], [-0.16, 0.06]];
    const sizes = [1, 0.8, 0.9, 1.1, 0.85, 0.95, 0.8, 1, 0.9, 0.85, 1.05, 0.9, 1];
    let D = 0, P = 0, mx = 0, my = 0, lastP = 0;
    const layout = () => {
      P = innerWidth * 0.7; D = innerWidth * 0.55;
      $("#pz-stage").style.perspective = `${P}px`;
      tiles.forEach((t, i) => { const w = Math.min(innerWidth * 0.3, 470) * sizes[i % sizes.length]; t.style.width = `${w}px`; t.style.height = `${w * (i % 3 === 1 ? 1.25 : 0.78)}px`; t.style.marginLeft = `${-w / 2}px`; t.style.marginTop = `${(-w * (i % 3 === 1 ? 1.25 : 0.78)) / 2}px`; });
    };
    let last = -1;
    const render = (p) => {
      lastP = p;
      const cam = p * (N + 0.6) * D; // camera travel
      let best = -1, bestZ = -1e9;
      tiles.forEach((t, i) => {
        const [sx, sy] = spots[i % spots.length];
        const z = -(i + 1) * D + cam;
        const fadeIn = G.utils.clamp(0, 1, (z + D * 4.2) / (D * 1.6));
        const fadeOut = G.utils.clamp(0, 1, (P * 0.82 - z) / (P * 0.35));
        const o = fadeIn * fadeOut;
        const spread = 1 + Math.max(0, z / P) * 0.9; // drift outwards as it passes the camera
        t.style.transform = `translate3d(${(sx * innerWidth * spread + mx * (z / D) * 8).toFixed(1)}px, ${(sy * innerHeight * spread + my * (z / D) * 6).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(-sx * 18).toFixed(1)}deg)`;
        t.style.opacity = o.toFixed(3);
        t.style.visibility = o < 0.01 ? "hidden" : "visible";
        t.style.filter = z < -D * 2 ? `blur(${Math.min(6, (-z - D * 2) / D * 3).toFixed(1)}px)` : "none";
        if (z < P * 0.5 && z > bestZ) { bestZ = z; best = i; }
      });
      if (best !== last) {
        last = best;
        tiles.forEach((t, i) => t.classList.toggle("is-near", i === best));
        now.innerHTML = best >= 0 ? info(best) : "";
        count.textContent = `${pad(best + 1)} / ${pad(N)}`;
      }
      title.style.opacity = G.utils.clamp(0, 1, 1 - p * 7);
      title.style.transform = `translate(-50%, -50%) scale(${1 + p * 6})`;
      bar.style.transform = `scaleX(${p})`;
    };
    layout(); render(0);
    if (finePointer) window.addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; if (sec.getBoundingClientRect().top < 10 && sec.getBoundingClientRect().bottom > innerHeight) render(lastP); }, { passive: true });
    ST.create({
      trigger: $("#pz-pin"), start: "top top", end: () => `+=${innerHeight * (N * 0.45 + 0.6)}`, pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (s) => render(s.progress), onRefresh: (s) => { layout(); render(s.progress); },
    });
  }

  /* ================= HOME: method — pinned stepper ================= */
  function method() {
    const sec = $("#method"), cards = $("#xp-cards");
    if (!sec || !cards) return;
    const steps = [
      ["i.", "Discover", "We map the product, audience and constraints before a single sprint burns.", ["Product audit", "Stack plan", "Roadmap"], ED.ctaVideo],
      ["ii.", "Build", "Ship in focused loops — interfaces, APIs, automations and infrastructure together.", ["Weekly demos", "Preview envs", "CI/CD"], STACKS[0].video],
      ["iii.", "Polish", "Motion, performance and ops hardening until the experience feels inevitable.", ["Motion pass", "Perf budget", "Observability"], STACKS[3].video],
    ];
    $("#xp-steps").innerHTML = steps.map(([, t], i) => `<div class="xp-step"><b>${pad(i + 1)} ${t}</b><span><i></i></span></div>`).join("");
    cards.innerHTML = steps.map(([r, t, p, tags, v]) => `
      <article class="xp-card">
        <div><span class="roman">${r}</span><h3>${t}</h3><p>${p}</p><ul>${tags.map((x) => `<li>${x}</li>`).join("")}</ul></div>
        <figure><video muted loop playsinline preload="none" data-src="${v}"></video></figure>
      </article>`).join("");
    $$("video", cards).forEach((v) => lazyVideo(v, v.dataset.src));
    const num = $("#xp-num");
    if (!motion) { sec.classList.add("xp--static"); return; }
    const c = $$(".xp-card", cards), bars = $$(".xp-step i", sec);
    G.set(c, { autoAlpha: 0, y: 40 });
    const o = { t: -1 };
    const tl = G.timeline({
      defaults: { ease: "power2.inOut" },
      onUpdate: () => {
        bars.forEach((b, n) => (b.style.transform = `scaleX(${G.utils.clamp(0, 1, o.t - n + 1)})`));
        num.textContent = pad(G.utils.clamp(1, 3, Math.round(o.t) + 1));
      },
      scrollTrigger: { trigger: $("#xp-pin"), start: "top top", end: `+=${(steps.length + 0.6) * 85}%`, pin: true, scrub: 1, anticipatePin: 1 },
    });
    tl.to({}, { duration: 0.15 }).to(o, { t: 0, duration: 1.2 }).to(c[0], { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, "-=0.45").to({}, { duration: 0.3 });
    for (let e = 1; e < steps.length; e++) {
      const t = tl.duration();
      tl.to(o, { t: e, duration: 1 }, t)
        .to(c[e - 1], { autoAlpha: 0, y: -40, duration: 0.35, ease: "power2.in" }, t + 0.1)
        .to(c[e], { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, t + 0.55)
        .to({}, { duration: 0.3 });
    }
  }

  /* ================= stack page ================= */
  function stackPage() {
    const root$ = $("#stack-page");
    if (!root$) return;
    const idx = STACKS.findIndex((s) => s.slug === root$.dataset.slug);
    const stack = STACKS[idx];
    if (!stack) { root$.innerHTML = `<section class="ct wrap" data-tone="light"><h1 class="ct-title">Not <em>found.</em></h1></section>`; return; }
    const next = STACKS[(idx + 1) % STACKS.length];
    const head = (k, a, b) => { const h = (stack.heads && stack.heads[k]) || [a, b]; return `${h[0]} <em>${h[1]}</em>`; };
    root$.innerHTML = `
      <section class="sp-hero" data-tone="light">
        <div class="wrap">
          <div class="sp-crumbs"><a class="label" href="/#stacks">← All stacks</a><span class="label"><b>${pad(idx + 1)}</b> / ${pad(STACKS.length)}</span></div>
          <span class="label">Stack — ${stack.short}</span>
          <h1 class="sp-title" data-chars>${accent(stack.title)}</h1>
          <div class="sp-meta" data-stagger>
            <div><span class="label">Focus</span><span>${stack.tagline}</span></div>
            <div><span class="label">Toolkit</span><span>${stack.tools.length} tools · ${(stack.platforms || []).length} platforms</span></div>
            <div><span class="label">Client work</span><span>${(stack.past || []).filter((p) => p.kind === "client").length} client projects on this page</span></div>
            <div><span class="label">Lead</span><span>${SITE.leader.name} — ${SITE.leader.location}</span></div>
          </div>
        </div>
        <div class="sp-media" id="sp-media"><div class="sp-media-inner"><video muted loop playsinline poster="${stack.image}" id="sp-video"></video><span class="cap">${stack.title} — in motion</span></div></div>
      </section>
      <section class="sec" data-tone="light">
        <div class="wrap two-col">
          <span class="label">(i) — Overview</span>
          <p class="lead-xl scrub-words" data-scrub-words>${stack.description}</p>
          ${stack.plain ? `<dl class="plain" data-stagger>${[["Who it's for", stack.plain.who], ["The problem", stack.plain.problem], ["What you get", stack.plain.get]].map(([k, v]) => `<div><dt class="label">${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
          <div class="toolbox"><span class="label">(ii) — Tools we ship with</span><div class="chips" data-stagger>${stack.tools.map((t) => `<span class="chip">${t}</span>`).join("")}</div></div>
        </div>
      </section>
      <section class="sec pf" data-tone="light" style="padding-top:0">
        <div class="wrap">
          <div class="sec-head"><span class="label">(iii) — Platforms</span><h2 class="h2" data-words>${head("platforms", "Built on what", "you already run.")}</h2><span class="label sec-aside">${(stack.platforms || []).length} platforms · hover a tag</span></div>
          <div class="pf-rail" aria-hidden="true"><i></i></div>
          <ul class="pf-grid">${(stack.platforms || []).map((p, i) => `<li class="pf-tag" style="--i:${i};--sw:${((i * 37) % 9) - 4}deg" tabindex="0"><div class="pf-card"><div class="pf-front"><span class="pf-hole"></span><span class="pf-logo">${p.icon ? `<img src="https://cdn.simpleicons.org/${p.icon}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('b'),{textContent:'${p.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}'}))" />` : `<b>${p.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}</b>`}</span><strong>${p.name}</strong><small>${pad(i + 1)}</small></div><div class="pf-back"><span class="pf-hole"></span><small>${p.name}</small><p>${p.note}</p><em>In the toolkit ✦</em></div></div></li>`).join("")}</ul>
        </div>
      </section>
      <section class="sec" data-tone="light" style="padding-top:0">
        <div class="wrap">
          <div class="sec-head"><span class="label">(iv) — Studio concepts</span><h2 class="h2" data-words>${head("product", "Solutions,", "framed.")}</h2><span class="label sec-aside">Auto-plays · hover to pause</span></div>
          ${solutionStageMarkup(stack.products || [])}
        </div>
      </section>
      ${pastMarkup(stack)}
      <section class="sec" data-tone="light">
        <div class="wrap">
          <div class="sec-head"><span class="label">(vi) — Skills</span><h2 class="h2" data-words>${head("skills", "Depth across", "the stack.")}</h2><span class="label sec-aside">${(stack.skills || []).length} disciplines</span></div>
          <ol class="skills" data-stagger>${(stack.skills || []).map((s) => `<li>${s}</li>`).join("")}</ol>
        </div>
      </section>
      <section class="sec" data-tone="dark">
        <div class="wrap">
          <div class="sec-head"><span class="label">(vii) — Selected experience</span><h2 class="h2" data-words>${head("patterns", "Work patterns we", "know cold.")}</h2><span class="label sec-aside">${stack.experiences.length} patterns</span></div>
          <div class="exp" data-stagger>${stack.experiences.map((e, i) => `<article class="exp-item"><span>${pad(i + 1)}</span><h3>${e.title}</h3><p>${e.detail}</p></article>`).join("")}</div>
        </div>
      </section>
      <a class="next" href="/${next.slug}/" data-tone="dark">
        <video muted loop playsinline preload="none" poster="${next.image}" id="next-video"></video>
        <div class="wrap"><span class="label">Next stack — ${pad(((idx + 1) % STACKS.length) + 1)} / ${pad(STACKS.length)}</span><span class="display" data-chars>${accent(next.title)} →</span></div>
      </a>
      <section class="sec cta" data-tone="dark">
        <div class="wrap">
          <span class="label">(viii) — Next step</span>
          <h2 class="cta-title" data-words>Want this on <em>your product?</em></h2>
          <div class="cta-row">
            <div><span class="label">Enquiries</span><a href="/contact/#contact-form">Project form →</a></div>
            <div><span class="label">Stack</span><span>${stack.title}</span></div>
            <div><span class="label">Local time</span><span><time data-clock>--:--</time> PT</span></div>
            <a class="btn" data-magnetic href="/contact/?stack=${encodeURIComponent(stack.title)}#contact-form"><span>Talk with ${SITE.leader.name} <span class="ico">→</span></span></a>
          </div>
        </div>
      </section>`;
    lazyVideo($("#sp-video"), stack.video);
    lazyVideo($("#next-video"), next.video);
    $$("[data-lv]").forEach((it) => {
      const screen = $(".lv-screen", it), shot = $(".lv-shot", it), pscr = $(".lv-pscreen", it), pshot = $(".lv-pscreen img", it);
      [shot, pshot].forEach((im) => im && !im.complete && im.addEventListener("load", () => ST && ST.refresh(), { once: true }));
      if (!motion) return;
      const tl = G.timeline({ scrollTrigger: { trigger: it, start: "top 75%", end: "bottom 25%", scrub: 1, invalidateOnRefresh: true } });
      if (shot) tl.to(shot, { y: () => -Math.max(0, shot.offsetHeight - screen.clientHeight), ease: "none" }, 0);
      if (pshot) tl.to(pshot, { y: () => -Math.max(0, pshot.offsetHeight - pscr.clientHeight), ease: "none" }, 0);
      G.fromTo($(".lv-win", it), { rotationX: 14, y: 60, transformPerspective: 1600 }, { rotationX: 0, y: 0, ease: "none", scrollTrigger: { trigger: it, start: "top bottom", end: "top 35%", scrub: true } });
      const ph = $(".lv-phone", it), note = $(".lv-note", it);
      if (ph) G.fromTo(ph, { y: isMobile() ? 30 : 140, rotation: 6 }, { y: isMobile() ? 0 : -30, rotation: -2, ease: "none", scrollTrigger: { trigger: it, start: "top bottom", end: "bottom top", scrub: true } });
      if (note && !isMobile()) G.fromTo(note, { y: 80, rotation: -7 }, { y: -60, rotation: -2, ease: "none", scrollTrigger: { trigger: it, start: "top bottom", end: "bottom top", scrub: true } });
      G.from($$(".lv-info > *", it), { y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: it, start: "top 70%", once: true } });
    });
    $$(".lv-device--app").forEach((d) => {
      if (!motion) return;
      const [a, b, c] = $$(".lv-card", d);
      const st = { trigger: d, start: "top 85%", end: "center 45%", scrub: 1 };
      G.from(a, { x: 0, rotation: 0, y: 30, ease: "none", scrollTrigger: st });
      G.from(c, { x: 0, rotation: 0, y: 30, ease: "none", scrollTrigger: { ...st } });
      G.from(b, { y: 90, ease: "none", scrollTrigger: { ...st } });
      G.from($(".lv-store", d), { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: d, start: "top 80%", once: true } });
    });
    $$("[data-film]").forEach((pl) => {
      const v = $("video", pl), fill = $(".lv-tl-fill", pl), tc = $(".lv-tc", pl), btn = $("[data-film-sound]", pl.closest(".lv"));
      const t2 = (n) => String(Math.floor(n)).padStart(2, "0");
      const label = (on) => { if (btn) $("span", btn).firstChild.textContent = on ? "Mute " : "Play with sound "; };
      v.addEventListener("timeupdate", () => {
        fill.style.transform = `scaleX(${v.duration ? v.currentTime / v.duration : 0})`;
        tc.textContent = `00:${t2(v.currentTime / 60)}:${t2(v.currentTime % 60)}`;
      });
      v.addEventListener("play", () => pl.classList.add("is-playing"));
      v.addEventListener("pause", () => pl.classList.remove("is-playing"));
      if (motion && "IntersectionObserver" in window) {
        new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 }).observe(pl);
      }
      $(".lv-screen", pl).addEventListener("click", () => (v.paused ? v.play().catch(() => {}) : v.pause()));
      if (btn) btn.addEventListener("click", () => {
        v.muted = !v.muted;
        if (!v.muted) { v.currentTime = 0; v.play().catch(() => {}); }
        label(!v.muted);
      });
    });
    $$("[data-ar]").forEach((c, i) => {
      if (!motion) return;
      G.from(c, { y: 50, opacity: 0, duration: 1.1, delay: (i % 2) * 0.08, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 88%", once: true } });
    });
    $$(".pf-tag").forEach((t) => t.addEventListener("click", () => t.classList.toggle("is-flip")));
    const inner = $(".sp-media-inner");
    if (motion) G.fromTo(inner, { clipPath: "inset(10% 18% 10% 18% round 20px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: "#sp-media", start: "top 85%", end: "top top", scrub: true } });
    else inner.style.clipPath = "none";
  }

  /* Past work: live client sites (real screenshots that scroll as you do), then the rest of the record —
     client projects with their review, portfolio pieces and labelled studio concepts. */
  function pastMarkup(stack) {
    const past = stack.past || [];
    if (!past.length) return "";
    const lives = past.filter((p) => p.live || p.film || p.app), rest = past.filter((p) => !p.live && !p.film && !p.app);
    const apps = past.filter((p) => p.app).length;
    const sites = past.filter((p) => p.live).length, films = past.filter((p) => p.film).length;
    const rated = past.filter((p) => p.r);
    const avg = rated.length ? (rated.reduce((s, p) => s + p.r, 0) / rated.length).toFixed(1) : "";
    const contact = `/contact/?stack=${encodeURIComponent(stack.title)}#contact-form`;
    const badge = (p) => p.kind === "client" ? `<span class="pw-badge pw-badge--client">${p.r ? `★ ${p.r.toFixed(1)} · Freelancer client` : p.app ? `Client app · ${p.app.by}` : "Client project"}</span>`
      : p.kind === "portfolio" ? `<span class="pw-badge">Portfolio piece</span>` : `<span class="pw-badge pw-badge--concept">Studio concept</span>`;
    const tags = (p) => `<ul class="pw-tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>`;
    const lock = `<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2M2 6h8v7H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
    const head = [sites && `${sites} live site${sites > 1 ? "s" : ""}`, films && `${films} film${films > 1 ? "s" : ""}`, apps && `${apps} app${apps > 1 ? "s" : ""} on the App Store`, rated.length && `${rated.length} client review${rated.length > 1 ? "s" : ""} · ★ ${avg}`].filter(Boolean).join(" · ") || `${past.length} projects`;
    const liveCase = (p, i) => `
            <article class="lv${i % 2 ? " lv--r" : ""}" data-lv>
              <div class="lv-stage">
                <b class="lv-num" aria-hidden="true">${pad(i + 1)}</b>
                ${p.app ? `<div class="lv-device lv-device--app">
                  <a class="lv-store" href="${p.app.url}" target="_blank" rel="noopener" aria-label="${p.t.split(" — ")[0]} on the App Store (new tab)">
                    <img class="lv-icon" src="${p.app.icon}" alt="" loading="lazy" />
                    <span class="lv-store-t"><b>${p.t.split(" — ")[0]}</b><small>${p.app.by} · iPhone</small></span>
                    <span class="lv-store-r"><b>★ ${p.app.rating.toFixed(1)}</b><small>${p.app.count} ratings</small></span>
                    <span class="lv-get">View</span>
                  </a>
                  <div class="lv-fan">${p.app.shots.map((src, k) => `<img class="lv-card lv-card--${k}" src="${src}" alt="${k ? "" : `App Store screenshots of ${p.t.split(" — ")[0]}`}" loading="lazy" />`).join("")}</div>
                </div>` : p.film ? `<div class="lv-device lv-device--film"><div class="lv-win lv-player" data-film>
                  <span class="lv-bar"><span class="lv-dots"><i></i><i></i><i></i></span><span class="lv-url">▶ ${p.t.split(" — ")[0]} · ${p.film.fmt}</span><span class="lv-on lv-rec"><i></i>Rec</span></span>
                  <span class="lv-screen lv-screen--film"><video src="${p.film.src}" poster="${p.film.poster}" preload="none" muted loop playsinline aria-label="${p.t}"></video><span class="lv-tc">00:00:00</span><span class="lv-play" aria-hidden="true">▶</span></span>
                  <span class="lv-tl" aria-hidden="true"><i class="lv-tl-fill"></i></span>
                </div></div>` : `<div class="lv-device"><a class="lv-win" href="${p.live.url}" target="_blank" rel="noopener" aria-label="Open ${p.live.host} (live site, new tab)">
                  <span class="lv-bar"><span class="lv-dots"><i></i><i></i><i></i></span><span class="lv-url">${lock}${p.live.host}</span><span class="lv-on"><i></i>Live</span></span>
                  <span class="lv-screen"><img class="lv-shot" src="${p.live.d}" alt="The live homepage of ${p.live.host}" loading="lazy" /></span>
                </a>
                <div class="lv-phone" aria-hidden="true"><span class="lv-pscreen"><img src="${p.live.m}" alt="" loading="lazy" /></span></div></div>`}
                ${p.q ? `<figure class="lv-note"><span class="lv-stars" aria-label="${p.r.toFixed(1)} out of 5">★★★★★</span><blockquote>“${p.q}”</blockquote><figcaption>${p.qn ? `${p.qn} · ` : ""}Verified client · Freelancer.com</figcaption></figure>` : ""}
              </div>
              <div class="lv-info">
                <div class="pw-meta"><span class="label">Case ${pad(i + 1)} / ${pad(lives.length)}</span>${badge(p)}</div>
                <h3>${p.t}</h3>
                <p>${p.d}</p>
                ${tags(p)}
                <div class="lv-acts">${p.app ? `<a class="btn" data-magnetic href="${p.app.url}" target="_blank" rel="noopener"><span>View on the App Store <span class="ico">↗</span></span></a>` : p.film ? `<button class="btn" type="button" data-film-sound><span>Play with sound <span class="ico">♪</span></span></button>` : `<a class="btn" data-magnetic href="${p.live.url}" target="_blank" rel="noopener"><span>Visit ${p.live.host} <span class="ico">↗</span></span></a>`}<a class="pw-link" href="${contact}">Want one like it? <span>→</span></a></div>
              </div>
            </article>`;
    const card = (p, i) => `
            <article class="ar-card ar-card--${p.kind}" data-ar>
              <div class="pw-meta"><span class="label">${pad(i + 1)}</span>${badge(p)}</div>
              <h3>${p.t}</h3>
              <p>${p.d}</p>
              ${tags(p)}
              ${p.q ? `<blockquote class="ar-q"><p>${p.q}</p><cite>${p.r ? `${"★".repeat(Math.round(p.r))} · ` : ""}${p.qn ? `${p.qn} · ` : ""}Verified client · Freelancer.com</cite></blockquote>` : ""}
            </article>`;
    return `<section class="sec pw" data-tone="light" style="padding-top:0">
        <div class="wrap">
          <div class="sec-head"><span class="label">(v) — Past work</span><h2 class="h2" data-words>${lives.length ? "Live, launched," : "Delivered and"} <em>reviewed.</em></h2><span class="label sec-aside">${head}</span></div>
          ${lives.length ? `<div class="lv-list">${lives.map(liveCase).join("")}
          </div>` : ""}
          ${rest.length ? `<div class="ar">
            <div class="ar-head"><span class="label">${lives.length ? "More from the record" : "From the record"}</span><a class="pw-link" href="${contact}">Have something similar in mind? <span>→</span></a></div>
            <div class="ar-grid">${rest.map(card).join("")}
            </div>
          </div>` : ""}
          <p class="pw-note">Reviews are quoted from verified Freelancer.com clients. Live sites open in a new tab; screenshots taken from the live sites; films are the delivered cut; app screenshots and ratings are from the App Store. Studio concepts are self-initiated ideas.</p>
        </div>
      </section>`;
  }

  function solutionStageMarkup(products) {
    if (!products.length) return "";
    const first = products[0];
    const det = (p) => (p.details || []).map((d) => `<li>${d}</li>`).join("");
    const blt = (p) => (p.built || []).map((d) => `<span class="chip">${d}</span>`).join("");
    return `
      <div class="solution-stage" data-solution-stage>
        <div class="solution-stage-grid">
          <ol class="solution-list" aria-label="Solutions">${products.map((p, i) => `<li><button type="button" class="solution-item ${i ? "" : "is-active"}" data-index="${i}" aria-pressed="${!i}"><span class="solution-num">${pad(i + 1)}</span><span class="solution-item-body"><strong>${p.title}</strong><em>${(p.built || [p.device]).join(" · ")}</em></span></button></li>`).join("")}</ol>
          <div class="solution-viewport">
            <div class="solution-viewport-meta"><span><i data-solution-index>01</i> / ${pad(products.length)} — Look</span><span data-solution-device>${first.device || "product"}</span></div>
            <div class="solution-frames">${products.map((p, i) => `
              <figure class="solution-frame ${i ? "" : "is-active"}" data-frame="${i}">
                <div class="sf-look"><img src="${p.still || p.look || p.src}" alt="" ${i ? 'loading="lazy"' : ""} /></div>
                <div class="sf-screen sf-screen--${p.device || "desktop"}"><div class="sf-bar"><i></i><i></i><i></i></div><img src="${p.src}" alt="${p.alt}" ${i ? 'loading="lazy"' : ""} /></div>
                ${p.item ? `<div class="sf-tag"><span class="sf-hole"></span><img src="${p.item.src}" alt="${p.item.name}" loading="lazy" /><b>${p.item.name}</b><span>${p.item.price}</span></div>` : ""}
                <span class="sf-mark">${pad(i + 1)}</span>
              </figure>`).join("")}</div>
            <div class="solution-progress" aria-hidden="true"><i data-solution-progress></i></div>
            <div class="solution-caption">
              <div><h3 data-solution-title>${first.title}</h3><p data-solution-copy>${first.solution || ""}</p></div>
              <div><ul class="sf-details" data-solution-details>${det(first)}</ul><div class="chips sf-built" data-solution-built>${blt(first)}</div></div>
            </div>
            <div class="solution-thumbs">${products.map((p, i) => `<button type="button" class="solution-thumb ${i ? "" : "is-active"}" data-index="${i}" aria-label="${p.title}"><img src="${p.still || p.look || p.src}" alt="" loading="lazy" /></button>`).join("")}</div>
          </div>
        </div>
      </div>`;
  }

  function solutionStages() {
    const slugRoot = $("#stack-page");
    if (!slugRoot) return;
    const source = STACKS.find((s) => s.slug === slugRoot.dataset.slug)?.products || [];
    $$("[data-solution-stage]").forEach((stage) => {
      let index = 0, timer = null, raf = null, start = 0;
      const DUR = 4500;
      const $s = (k) => $(`[data-solution-${k}]`, stage);
      const frames = $(".solution-frames", stage);
      function setActive(n) {
        index = (n + source.length) % source.length;
        const item = source[index];
        $$(".solution-item", stage).forEach((el) => { const on = +el.dataset.index === index; el.classList.toggle("is-active", on); el.setAttribute("aria-pressed", String(on)); });
        $$(".solution-frame", stage).forEach((el) => el.classList.toggle("is-active", +el.dataset.frame === index));
        $$(".solution-thumb", stage).forEach((el) => el.classList.toggle("is-active", +el.dataset.index === index));
        $s("title").textContent = item.title;
        $s("copy").textContent = item.solution || "";
        $s("index").textContent = pad(index + 1);
        $s("device").textContent = item.device || "product";
        $s("details").innerHTML = (item.details || []).map((d) => `<li>${d}</li>`).join("");
        $s("built").innerHTML = (item.built || []).map((d) => `<span class="chip">${d}</span>`).join("");
        startProgress();
      }
      const tick = (now) => { const t = Math.min(1, (now - start) / DUR); $s("progress").style.transform = `scaleX(${t})`; if (t < 1) raf = requestAnimationFrame(tick); };
      function stop() { clearInterval(timer); cancelAnimationFrame(raf); }
      function startProgress() { stop(); if (reduced) return; start = performance.now(); raf = requestAnimationFrame(tick); timer = setInterval(() => setActive(index + 1), DUR); }
      stage.addEventListener("click", (e) => { const b = e.target.closest("[data-index]"); if (b) setActive(+b.dataset.index); });
      stage.addEventListener("mouseenter", stop);
      stage.addEventListener("mouseleave", startProgress);
      // 3D tilt of the frame
      if (motion && finePointer) {
        frames.addEventListener("pointermove", (e) => { const r = frames.getBoundingClientRect(); frames.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); frames.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
        frames.addEventListener("pointerleave", () => { frames.style.setProperty("--mx", 0); frames.style.setProperty("--my", 0); });
      }
      setActive(0);
    });
  }

  /* ================= contact page ================= */
  function contactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const pills = $("#stack-pills");
    const preset = new URLSearchParams(location.search).get("stack");
    if (pills) {
      const opts = [...STACKS.map((s) => s.title), "Not sure yet"];
      pills.innerHTML = opts.map((o, i) => `<label><input type="radio" name="stack" value="${o}" ${(preset ? preset === o : i === opts.length - 1) ? "checked" : ""} /><span>${o}</span></label>`).join("");
    }
    // Main site (public email set): the brief is posted to /api/brief and reaches Christina directly
    // (Telegram + email); if that fails, the visitor's email app opens with it instead.
    // Freelancer-safe copy (no email): the brief is copied and her Freelancer profile opens.
    const mail = (SITE.contact && SITE.contact.email) || "";
    const flUrl = (SITE.freelancer && SITE.freelancer.url) || "https://www.freelancer.com/u/floatingfish29";
    const label = $(".btn-label", form), note = $("#form-note"), btn = $('button[type="submit"]', form);
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const sentTo = `<a href="mailto:${mail}">${mail}</a>`;
    const say = (l, n) => { if (label) label.textContent = l; if (note) note.innerHTML = n; };
    if (mail) say("Send brief", `Goes straight to Christina — she'll reply to the email you leave above. Prefer Freelancer? <a href="${flUrl}" target="_blank" rel="noopener">Hire Christina there ↗</a>`);
    else $$("[data-direct]", form).forEach((el) => el.remove());

    const copy = (text) => {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => true, () => false);
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      ta.remove(); return Promise.resolve(ok);
    };
    let busy = false;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      const d = new FormData(form);
      const get = (k) => String(d.get(k) || "").trim();
      const f = { name: get("name"), email: get("email"), company: get("company"), stack: get("stack") || "Not sure yet", message: get("message") };
      const brief = `Hi ${SITE.leader.name},\n\nProject: ${f.stack}\n\n${f.message}\n\n— ${f.name}${f.company ? `, ${f.company}` : ""}${f.email ? `\n${f.email}` : ""}`;

      if (!mail) {
        const copied = await copy(brief);
        say(copied ? "Brief copied ✓ — opening Freelancer" : "Opening Freelancer…",
          esc(copied ? "Your brief is on the clipboard. Paste it into a message on Christina's profile." : "Couldn't copy automatically — select your brief above, copy it, then paste it on Freelancer."));
        window.open(flUrl, "_blank", "noopener");
        return;
      }

      busy = true;
      if (btn) btn.disabled = true;
      say("Sending…", "Sending your brief to Christina…");
      let status = 0;
      try {
        const r = await fetch("/api/brief/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...f, website: get("website"), page: location.pathname }),
        });
        status = r.status;
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.ok) {
          say("Sent ✓", `Thanks ${esc(f.name.split(" ")[0])} — your brief is with Christina. She'll reply to <b>${esc(f.email)}</b>.`);
          form.reset();
          setTimeout(() => { busy = false; if (btn) btn.disabled = false; if (label) label.textContent = "Send another brief"; }, 6000);
          return;
        }
      } catch (_) {}
      // couldn't deliver from the page: fall back to the visitor's own email app
      busy = false;
      if (btn) btn.disabled = false;
      const copied = await copy(brief);
      say("Send brief", `${status === 429 ? "Too many briefs from this connection right now." : "Couldn't send from the page."} Your email app is opening with the brief${copied ? " (also copied)" : ""} — or email it to ${sentTo}.`);
      const subject = `New project brief — ${f.stack}${f.name ? ` · ${f.name}` : ""}`;
      location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    });
  }

  /* ================= boot ================= */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    clock();
    scrollProgress();
    smooth();
    // build page content first, then wire scroll animations in document order
    const heroIntro = heroSetup();
    engine();
    marquee();
    ide();
    stats();
    pipeline();
    showcase();
    stackRows();
    corridor();
    reel();
    places();
    method();
    lazyVideo($("#cta-video"), ED.ctaVideo);
    stackPage();
    solutionStages();
    contactPage();
    contactForm();
    reveals();
    magnetic();
    themes();
    clock();
    if (ST) {
      ST.sort();
      ST.refresh();
      window.addEventListener("load", () => ST.refresh());
    }
    arriveAtHash();
    preloader(() => heroIntro && heroIntro());
  });
})();
