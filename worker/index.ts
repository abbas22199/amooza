export interface Env { DB: D1Database; }
const headers = { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type,authorization" };
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers });
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (url.pathname === "/api/health") return json({ ok: true, service: "amooza-api", timestamp: new Date().toISOString() });
    if (url.pathname === "/api/courses" && request.method === "GET") {
      try {
        const { results } = await env.DB.prepare("SELECT id, title, slug, description, category, level, duration_minutes, published_at FROM courses WHERE is_published = 1 ORDER BY published_at DESC LIMIT 100").all();
        return json({ data: results });
      } catch {
        return json({ error: "database_not_ready", message: "پایگاه داده هنوز آماده‌سازی نشده است." }, 503);
      }
    }
    return json({ error: "not_found", message: "مسیر موردنظر پیدا نشد." }, 404);
  }
};