// Kor'Vesa YellowScribe relay — a tiny Cloudflare Worker.
//
// YellowScribe (yellowscribe.link) doesn't let other web apps read its army
// codes, so Kor'Vesa asks this relay instead. It only ever fetches
//   https://yellowscribe.link/get_army_by_id?id=<8 hex characters>
// and passes the answer back with a header that lets the app read it.
// It stores nothing and can't be used to fetch any other site.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: CORS });

    const id = (new URL(request.url).searchParams.get("id") || "").trim().toLowerCase();
    if (!/^[0-9a-f]{8}$/.test(id)) {
      return new Response(JSON.stringify({ err: "Not a YellowScribe code" }), {
        status: 400,
        headers: { ...CORS, "Content-Type": "application/json" },
      });
    }

    const upstream = await fetch(`https://yellowscribe.link/get_army_by_id?id=${id}`);
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  },
};
