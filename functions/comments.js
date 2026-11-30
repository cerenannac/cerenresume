// Cloudflare Pages Function: handles https://cerenannac.com/comments
// Comments are stored in a D1 database bound as "DB" (Pages > Settings > Bindings).

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

// GET /comments -> latest 50 comments, oldest first
export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      "SELECT name, message, created_at FROM comments ORDER BY id DESC LIMIT 50"
    ).all();
    return json(results.reverse());
  } catch (err) {
    return json({ status: "error", error: "Database not available" }, 500);
  }
}

// POST /comments { name, message }
export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ status: "error", error: "Invalid JSON" }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 60);
  const message = String(body.message || "").trim().slice(0, 500);
  if (!name || !message) {
    return json({ status: "error", error: "Name and message are required" }, 400);
  }

  try {
    await env.DB.prepare("INSERT INTO comments (name, message) VALUES (?, ?)")
      .bind(name, message)
      .run();
    return json({ status: "success" }, 201);
  } catch (err) {
    return json({ status: "error", error: "Could not save comment" }, 500);
  }
}
