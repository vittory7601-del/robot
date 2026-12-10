/**
 * Robottino AI proxy — Cloudflare Worker
 * Secrets required in Worker settings: GEMINI_API_KEY, ROBOT_PROXY_TOKEN.
 * Public code contains no provider key.
 */
const ALLOWED_ORIGINS = new Set(["https://vittory7601-del.github.io"]);
function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(origin) ? origin : "https://vittory7601-del.github.io",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Robottino-Provider, X-Robottino-Device",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(data, status, cors) {
  return new Response(JSON.stringify(data), {status, headers: {"Content-Type":"application/json; charset=utf-8", ...cors}});
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);
    if (request.method === "OPTIONS") return new Response(null, {status:204, headers:cors});
    if (request.method !== "POST") return json({error:"Method not allowed"},405,cors);
    if (!ALLOWED_ORIGINS.has(origin)) return json({error:"Origin not allowed"},403,cors);
    const auth = request.headers.get("Authorization") || "";
    const supplied = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
    if (!env.ROBOT_PROXY_TOKEN || !supplied || supplied !== env.ROBOT_PROXY_TOKEN) return json({error:"Unauthorized"},401,cors);
    if (!env.GEMINI_API_KEY) return json({error:"Server AI key is not configured"},503,cors);
    if ((request.headers.get("X-Robottino-Provider") || "gemini") !== "gemini") return json({error:"Only Gemini is enabled"},400,cors);
    const url = new URL(request.url);
    if (!url.pathname.endsWith("/chat/completions")) return json({error:"Route not found"},404,cors);
    const raw = await request.text();
    if (raw.length > 1000000) return json({error:"Request too large"},413,cors);
    let body;
    try { body = JSON.parse(raw); } catch { return json({error:"Invalid JSON"},400,cors); }
    if (!body || !Array.isArray(body.messages)) return json({error:"Expected chat completion request"},400,cors);
    if (!String(body.model || "").startsWith("gemini-")) body.model = "gemini-3.5-flash-lite";
    const upstream = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
    const response = await fetch(upstream,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+env.GEMINI_API_KEY},body:JSON.stringify(body)});
    const headers = new Headers(response.headers);
    for (const [key,value] of Object.entries(cors)) headers.set(key,value);
    headers.set("Cache-Control","no-store");
    return new Response(response.body,{status:response.status,headers});
  }
};
