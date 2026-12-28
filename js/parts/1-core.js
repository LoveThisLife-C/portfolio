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
