// API pública de OM Studio (Neon Function): guarda mensajes y "me gusta".
import { createHash } from "node:crypto";
const DB = process.env.DATABASE_URL;
const P = ["ks-store","madrigales","nani-cake","vive-y-canta","bufete","elixpix","deeremax","rega","pollo-crispy"];
const sql = async (query, params = []) => {
  const r = await fetch(`https://${new URL(DB).hostname}/sql`, { method: "POST", headers: { "Neon-Connection-String": DB }, body: JSON.stringify({ query, params }) });
  if (!r.ok) throw new Error("sql " + r.status + " " + (await r.text()).slice(0, 200));
  return (await r.json()).rows;
};
const ok = (o) => /^https:\/\/om-studio[a-z0-9-]*\.vercel\.app$/.test(o || "");
const txt = (v) => (typeof v === "string" ? v.trim() : "");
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
      if (raw.length > 6000) return out(413, { error: "largo" });
      let b; try { b = JSON.parse(raw) || {}; } catch { return out(400, { error: "json" }); }
      const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
      const origen = createHash("sha256").update("om|" + ip + "|" + DB).digest("hex").slice(0, 24);
      if (path === "/likes") {
        if (!P.includes(b.proyecto)) return out(400, { error: "proyecto" });
        await sql(b.on === false ? "delete from likes where proyecto=$1 and origen=$2" : "insert into likes(proyecto,origen) values($1,$2) on conflict do nothing", [b.proyecto, origen]);
        return out(200, (await sql("select count(*)::int n from likes where proyecto=$1", [b.proyecto]))[0]);
      }
      if (path === "/mensajes") {
        if (txt(b.empresa_web)) return out(201, { ok: true }); // trampa para bots
        const v = [txt(b.nombre), txt(b.contacto), txt(b.servicio), txt(b.mensaje)];
        if (v[0].length < 2 || v[0].length > 80 || v[1].length < 5 || v[1].length > 120 || v[2].length > 40 || v[3].length < 5 || v[3].length > 2000) return out(422, { error: "datos" });
        const r = await sql("insert into mensajes(nombre,contacto,servicio,mensaje,origen) select $1,$2,$3,$4,$5 where (select count(*) from mensajes where origen=$5 and creado>now()-interval '1 hour')<5 and (select count(*) from mensajes where creado>now()-interval '1 day')<300 returning id", [...v, origen]);
        return r.length ? out(201, { ok: true }) : out(429, { error: "limite" });
      }
      return out(404, { error: "no" });
    } catch (e) { console.error(e); return out(500, { error: "servidor" }); }
  },
};
