// Writes each service page's main content into its HTML file (between <!-- ssr --> markers inside
// <main id="stack-page">), so the page has real text and links before, or without, scripts.
// When scripts run, js/parts/4-pages.js replaces it with the full animated page.
// Run by build.sh. Reads js/data.js; no dependencies.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {}, URL };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8"), ctx);
const { STACKS, SITE } = ctx.window;

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const em = (pair) => `${esc(pair[0])} <em>${esc(pair[1])}</em>`;
const accent = (t) => { const p = String(t).split(" "); const l = p.pop(); return p.length ? `${esc(p.join(" "))} <em>${esc(l)}</em>` : `<em>${esc(l)}</em>`; };
const H = (s, k, a, b) => em((s.heads && s.heads[k]) || [a, b]);
const nav = `<nav class="ssr-nav wrap" aria-label="Main"><a class="ssr-logo" href="/">lovethislife</a><ul>${STACKS.map((x) => `<li><a href="/${x.slug}/">${esc(x.short)}</a></li>`).join("")}<li><a href="/contact/">Contact</a></li></ul></nav>`;

function page(s, i) {
  const past = s.past || [];
  const work = past.map((p) => {
    const tag = p.kind === "client" ? (p.r ? `★ ${p.r.toFixed(1)} · Freelancer client` : p.app ? `Client app · ${p.app.by}` : "Client project") : p.kind === "portfolio" ? "Portfolio piece" : "Studio concept";
    const link = p.live ? `<a href="${esc(p.live.url)}" rel="noopener">Visit ${esc(p.live.host)} ↗</a>` : p.app ? `<a href="${esc(p.app.url)}" rel="noopener">View on the App Store ↗</a>` : "";
    return `<li><span class="label">${esc(tag)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>${p.q ? `<blockquote>“${esc(p.q)}”<cite>${p.qn ? `${esc(p.qn)} · ` : ""}Verified client · Freelancer.com</cite></blockquote>` : ""}${link}</li>`;
  }).join("");
  const contact = `/contact/?stack=${encodeURIComponent(s.title)}#contact-form`;
  return `<div class="ssr">
      ${nav}
      <section class="wrap ssr-sec">
        <span class="label">Stack ${String(i + 1).padStart(2, "0")} — ${esc(s.short)}</span>
        <h1 class="h2">${accent(s.title)}</h1>
        <p class="ssr-lead">${esc(s.tagline)} ${esc(s.description)}</p>
        ${s.plain ? `<dl class="plain">${[["Who it's for", s.plain.who], ["The problem", s.plain.problem], ["What you get", s.plain.get]].map(([k, v]) => `<div><dt class="label">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
        <p><a class="ssr-btn" href="${contact}">Talk with ${esc(SITE.leader.name)} →</a></p>
      </section>
      ${past.length ? `<section class="wrap ssr-sec"><h2 class="h2">Past <em>work.</em></h2><ul class="ssr-work">${work}</ul></section>` : ""}
      <section class="wrap ssr-sec"><h2 class="h2">Tools we <em>ship with.</em></h2><p>${s.tools.map(esc).join(" · ")}</p>
        ${(s.platforms || []).length ? `<h2 class="h2">${H(s, "platforms", "Built on what", "you already run.")}</h2><p>${s.platforms.map((p) => esc(p.name)).join(" · ")}</p>` : ""}</section>
      ${(s.skills || []).length ? `<section class="wrap ssr-sec"><h2 class="h2">${H(s, "skills", "Depth across", "the stack.")}</h2><ul>${s.skills.map((k) => `<li>${esc(k)}</li>`).join("")}</ul></section>` : ""}
      <section class="wrap ssr-sec"><h2 class="h2">${H(s, "patterns", "Work patterns we", "know cold.")}</h2><ul>${s.experiences.map((e) => `<li><b>${esc(e.title)}.</b> ${esc(e.detail)}</li>`).join("")}</ul></section>
      <section class="wrap ssr-sec"><h2 class="h2">Want this on <em>your product?</em></h2><p><a class="ssr-btn" href="${contact}">Send a brief →</a> &nbsp; <a href="/${STACKS[(i + 1) % STACKS.length].slug}/">Next: ${esc(STACKS[(i + 1) % STACKS.length].title)} →</a></p></section>
      ${nav}
    </div>`;
}

let n = 0;
STACKS.forEach((s, i) => {
  const f = path.join(root, s.slug, "index.html");
  if (!fs.existsSync(f)) return;
  let html = fs.readFileSync(f, "utf8");
  const block = `<!-- ssr -->\n    ${page(s, i)}\n    <!-- /ssr -->`;
  if (/<!-- ssr -->[\s\S]*?<!-- \/ssr -->/.test(html)) html = html.replace(/<!-- ssr -->[\s\S]*?<!-- \/ssr -->/, () => block);
  else html = html.replace(/(<main id="stack-page"[^>]*>)(<\/main>)/, (_, a, b) => `${a}\n    ${block}\n    ${b}`);
  // hide the static copy while scripts build the page; show it again if they haven't after 4 s
  const flag = `<script>document.documentElement.classList.add("js");setTimeout(function(){if(!document.querySelector("#stack-page .sp-hero"))document.documentElement.classList.remove("js")},4000)</script>`;
  if (!html.includes('classList.add("js")')) html = html.replace(/(\s*)(<link rel="stylesheet" href="\/css\/styles\.css)/, (_, ws, l) => `${ws}${flag}${ws}${l}`);
  fs.writeFileSync(f, html);
  n++;
});
console.log(`prerendered ${n} service pages`);

// Home: "Client work" — live client sites with their Freelancer review, between <!-- clients --> markers.
const PICK = [["howardwilliamsbooks.com", "web"], ["badearlapparel.com", "ecommerce"], ["nolimitsdtftransfers.com", "ecommerce"]];
const cards = PICK.map(([host, slug]) => {
  const s = STACKS.find((x) => x.slug === slug), p = s && (s.past || []).find((x) => x.live && x.live.host === host);
  if (!p) throw new Error(`client work: ${host} not found on /${slug}/`);
  return `<article class="hc-card">
              <a class="hc-win" href="${esc(p.live.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(host)} (live site, new tab)">
                <span class="hc-bar"><span class="hc-dots"><i></i><i></i><i></i></span><span class="hc-url">${esc(host)}</span><span class="hc-on"><i></i>Live</span></span>
                <span class="hc-screen"><img src="${esc(p.live.d)}" alt="The live homepage of ${esc(host)}" loading="lazy" /></span>
              </a>
              <div class="hc-info">
                <span class="label">${p.r ? `★ ${p.r.toFixed(1)} · ` : ""}Freelancer client · ${esc(s.short)}</span>
                <h3>${esc(p.t)}</h3>
                <p>${esc(p.d)}</p>
                ${p.q ? `<blockquote class="hc-q"><p>“${esc(p.q)}”</p><cite>${p.qn ? `${esc(p.qn)} · ` : ""}Verified client · Freelancer.com</cite></blockquote>` : ""}
                <div class="hc-links"><a class="link-u" href="${esc(p.live.url)}" target="_blank" rel="noopener">Visit ${esc(host)} ↗</a><a class="link-u" href="/${slug}/">More ${esc(s.short)} work →</a></div>
              </div>
            </article>`;
}).join("\n            ");
const F = SITE.freelancer || {};
const homeBlock = `<!-- clients -->
      <section class="sec hc" id="clients" data-tone="light" aria-labelledby="hc-title">
        <div class="wrap">
          <div class="sec-head">
            <span class="label">(04) — Client work</span>
            <h2 class="h2" id="hc-title" data-words>Live sites, <em>real reviews.</em></h2>
            <span class="label sec-aside">★ ${Number(F.rating || 5).toFixed(1)} on Freelancer<br />${F.onTime}% on time · ${F.onBudget}% on budget</span>
          </div>
          <div class="hc-grid" data-stagger>
            ${cards}
          </div>
          <p class="hc-note">Each stack page has more client projects with their reviews. Reviews are quoted from verified Freelancer.com clients; screenshots are taken from the live sites.</p>
        </div>
      </section>
      <!-- /clients -->`;
{
  const f = path.join(root, "index.html");
  let html = fs.readFileSync(f, "utf8");
  if (/<!-- clients -->[\s\S]*?<!-- \/clients -->/.test(html)) html = html.replace(/<!-- clients -->[\s\S]*?<!-- \/clients -->/, () => homeBlock);
  else html = html.replace(/\n[ \t]*<!-- \d+ PIPELINE/, (m) => `\n\n      ${homeBlock}\n${m}`);
  fs.writeFileSync(f, html);
  console.log("prerendered Home client work");
}
