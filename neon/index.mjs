// API pública de OM Studio (Neon Function): guarda los "me gusta".
import { createHash } from "node:crypto";
const DB = process.env.DATABASE_URL;
const P = ["ks-store","madrigales","nani-cake","vive-y-canta","bufete","bufete-flores","elixpix","deeremax","rega","pollo-crispy"];
const sql = async (query, params = []) => {
  const r = await fetch(`https://${new URL(DB).hostname}/sql`, { method: "POST", headers: { "Neon-Connection-String": DB }, body: JSON.stringify({ query, params }) });
  if (!r.ok) throw new Error("sql " + r.status + " " + (await r.text()).slice(0, 200));
  return (await r.json()).rows;
};
const ok = (o) => /^https:\/\/om-studio[a-z0-9-]*\.vercel\.app$/.test(o || "");
export default {
  async fetch(req) {
    const o = req.headers.get("origin");
    const h = { "Content-Type": "application/json", Vary: "Origin", ...(ok(o) && { "Access-Control-Allow-Origin": o, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "GET,POST" }) };
    const out = (s, b) => new Response(JSON.stringify(b), { status: s, headers: h });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const path = new URL(req.url).pathname;
    try {
      if (req.method === "GET" && path === "/likes") return out(200, await sql("select proyecto, count(*)::int n from likes group by 1"));
      if (req.method !== "POST" || !ok(o)) return out(404, { error: "no" });
      const raw = await req.text();
      if (raw.length > 500) return out(413, { error: "largo" });
      let b; try { b = JSON.parse(raw) || {}; } catch { return out(400, { error: "json" }); }
      const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
      const origen = createHash("sha256").update("om|" + ip + "|" + DB).digest("hex").slice(0, 24);
      if (path === "/likes") {
        if (!P.includes(b.proyecto)) return out(400, { error: "proyecto" });
        await sql(b.on === false ? "delete from likes where proyecto=$1 and origen=$2" : "insert into likes(proyecto,origen) values($1,$2) on conflict do nothing", [b.proyecto, origen]);
        return out(200, (await sql("select count(*)::int n from likes where proyecto=$1", [b.proyecto]))[0]);
      }
      return out(404, { error: "no" });
    } catch (e) { console.error(e); return out(500, { error: "servidor" }); }
  },
};
