// Vercel function. Env: UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, ADMIN_PASSWORD
async function redis(...cmd) {
  const r = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error("storage error");
  return j.result;
}
const day = (ago = 0) => "orders:" + new Date(Date.now() + 19800000 - ago * 86400000).toISOString().slice(0, 10);
const text = (v, n) => String(v ?? "").trim().slice(0, n);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "POST") {
      const ip = text(req.headers["x-forwarded-for"], 60).split(",")[0];
      const hits = await redis("INCR", `rl:${ip}`);
      if (hits === 1) await redis("EXPIRE", `rl:${ip}`, 600);
      if (hits > 15) return res.status(429).json({ error: "Too many orders. Please call the cafe." });
      const b = req.body || {};
      const lines = (Array.isArray(b.lines) ? b.lines : []).slice(0, 40).map((l) => ({
        name: text(l.name, 60), qty: Math.min(20, Math.max(1, l.qty | 0)), price: Math.max(0, l.price | 0),
      }));
      const name = text(b.name, 40);
      if (!name || !lines.length || !/^[\w-]{8,40}$/.test(b.id)) return res.status(400).json({ error: "Invalid order" });
      const order = { id: b.id, name, type: b.type === "Dine-in" ? "Dine-in" : "Takeaway", lines,
        total: lines.reduce((s, l) => s + l.qty * l.price, 0), at: Date.now(), done: false };
      await redis("HSETNX", day(), order.id, JSON.stringify(order));
      await redis("EXPIRE", day(), 604800);
      return res.status(201).json({ ok: true });
    }
    const key = process.env.ADMIN_PASSWORD;
    if (!key || req.headers["x-admin-key"] !== key) return res.status(401).json({ error: "Wrong password" });
    if (req.method === "GET") {
      const all = [...(await redis("HVALS", day())), ...(await redis("HVALS", day(1)))];
      return res.json(all.map((s) => JSON.parse(s)).sort((a, b) => b.at - a.at));
    }
    if (req.method === "PATCH") {
      for (const k of [day(), day(1)]) {
        const s = await redis("HGET", k, text(req.body?.id, 40));
        if (s) await redis("HSET", k, req.body.id, JSON.stringify({ ...JSON.parse(s), done: true }));
      }
      return res.json({ ok: true });
    }
    return res.status(405).end();
  } catch {
    return res.status(500).json({ error: "Orders are unavailable" });
  }
}
