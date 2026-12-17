// POST /api/brief — contact-form briefs go straight to Christina:
//   • Telegram (always, same bot as the visitor alerts: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID)
//   • Email via Resend when RESEND_API_KEY is set (to BRIEF_TO — comma-separated for several inboxes —
//     from BRIEF_FROM; reply-to = the visitor)
// Replies { ok: true } when at least one channel delivered; the page falls back to a mailto otherwise.
const L = require("./_lib");

const clip = (s, n) => String(s ?? "").trim().slice(0, n);
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const SITES = /^https?:\/\/([a-z0-9-]+\.)*(lovethislife\.studio|vercel\.app)(:\d+)?(\/|$)/i;

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  // only accept forms posted from our own sites
  const from = String(req.headers.origin || req.headers.referer || "");
  if (!SITES.test(from)) return res.status(403).json({ ok: false });

  let b = req.body;
  try {
    if (Buffer.isBuffer(b)) b = b.toString("utf8");
    if (typeof b === "string") b = JSON.parse(b);
  } catch { return res.status(400).json({ ok: false }); }
  if (!b || typeof b !== "object") return res.status(400).json({ ok: false });
  // honeypot: a hidden field only bots fill in — pretend it worked
  if (clip(b.website, 200)) return res.status(200).json({ ok: true });

  const f = {
    name: clip(b.name, 120), email: clip(b.email, 200), company: clip(b.company, 160),
    stack: clip(b.stack, 80) || "Not sure yet", message: clip(b.message, 3500), page: clip(b.page, 200),
  };
  if (!f.name || f.message.length < 2 || !EMAIL.test(f.email)) return res.status(400).json({ ok: false, error: "missing" });

  // flood guard: at most 5 briefs per IP per hour
  const ip = String(req.headers["x-forwarded-for"] || req.headers["x-real-ip"] || "").split(",")[0].trim();
  try {
    const [n] = await L.redis(["INCR", `bf:${ip}`], ["EXPIRE", `bf:${ip}`, 3600]);
    if (n && n > 5) return res.status(429).json({ ok: false, error: "limit" });
  } catch {}

  const host = clip(String(req.headers.host || "").replace(/:\d+$/, ""), 80);
  const net = await L.ipInfo(ip).catch(() => ({}));
  const where = [net.city, net.region, net.cc].filter(Boolean).join(", ");
  const subject = `New project brief — ${f.stack} · ${f.name}`;

  const [tgOk, mailOk] = await Promise.all([
    L.tg("sendMessage", {
      text: [
        `📨 <b>New project brief</b> · ${L.esc(host)}`,
        "",
        `👤 <b>${L.esc(f.name)}</b>${f.company ? ` · ${L.esc(f.company)}` : ""}`,
        `✉️ ${L.esc(f.email)}`,
        `🧩 ${L.esc(f.stack)}`,
        ...(where ? [`📍 ${L.esc(where)}`] : []),
        "",
        L.esc(f.message),
      ].join("\n"),
    }).then((r) => !!(r && r.ok)).catch(() => false),
    sendEmail(f, subject, host, where).catch(() => false),
  ]);

  if (!tgOk && !mailOk) return res.status(502).json({ ok: false, error: "undelivered" });
  res.status(200).json({ ok: true });
};

async function sendEmail(f, subject, host, where) {
  const key = L.env("RESEND_API_KEY"), to = L.env("BRIEF_TO").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !to.length) return false;
  const text = [
    `New project brief from ${host}`,
    "",
    `Name:    ${f.name}`,
    `Email:   ${f.email}`,
    f.company ? `Company: ${f.company}` : null,
    `Stack:   ${f.stack}`,
    where ? `From:    ${where}` : null,
    "",
    f.message,
    "",
    "— Reply to this email to answer them directly.",
  ].filter((x) => x !== null).join("\n");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: L.env("BRIEF_FROM") || "lovethislife briefs <onboarding@resend.dev>",
      to, reply_to: f.email, subject, text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  return r.ok;
}
