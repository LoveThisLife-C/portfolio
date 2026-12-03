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

  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const current = path === "/" || path.endsWith("/index.html") ? "/" : "/" + path.split("/").filter(Boolean)[0];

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
  function lazyVideo(v, src) {
    if (!v || !src) return;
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
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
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
      G.from(words, { yPercent: 115, rotate: 4, duration: 1.4, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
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
            <button class="hd-menu" id="menu-btn" type="button" aria-expanded="false" aria-controls="menu">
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
              <p style="margin-top:12px"><a class="menu-mail" href="/contact/">Start a project →</a></p>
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
            <li><a href="/contact/">Start a project →</a></li>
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

  /* ---------------- preloader: count, fill, hinge open ---------------- */
  function preloader(done) {
    const pl = $("#pl");
    const finish = () => { root.classList.remove("is-loading"); done(); };
    if (!pl) return finish();
    if (!motion || sessionStorage.getItem("ltl-seen")) { pl.remove(); return finish(); }
    sessionStorage.setItem("ltl-seen", "1");
    const count = $("[data-pl-count]", pl), bar = $("[data-pl-bar]", pl), fill = $(".pl-name-fill", pl);
    const c = { v: 0 };
    let called = false;
    const go = () => { if (!called) { called = true; finish(); } };
    const tl = G.timeline();
    tl.to(c, {
      v: 100, duration: 1.7, ease: "power2.inOut",
      onUpdate: () => {
        count.textContent = pad(c.v, 3);
        bar.style.transform = `scaleX(${c.v / 100})`;
        fill.style.clipPath = `inset(${100 - c.v}% 0 0 0)`;
      },
    })
      .to($(".pl-inner", pl), { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" }, "+=0.15")
      .add(go, "-=0.15")
      .to($(".pl-top", pl), { rotationX: 100, yPercent: -40, duration: 1.4, ease: "expo.inOut" }, "<")
      .to($(".pl-bottom", pl), { rotationX: -100, yPercent: 40, duration: 1.4, ease: "expo.inOut" }, "<")
      .add(() => pl.remove());
    setTimeout(() => { if (!called) tl.progress(1); }, 6000); // background-tab safety
  }
