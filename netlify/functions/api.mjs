import { getStore } from "@netlify/blobs";

const AUTO_AFTER = 60000, AUTO_NEXT = 8000; // ms of host silence before auto questions
const AUTO = ["Is your person real?", "Is your person older than 18?",
  "Have you met this person?", "Does this person make you laugh?",
  "Does this person spend a lot of time on their phone?", "Is this person often late?",
  "Does this person love food?", "Would this person survive a zombie movie?",
  "Has this person ever borrowed something from you?",
  "Does this person think they are a good singer?",
  "Does this person know where the snacks are?", "Would this person get lost in a parking lot?"];
const fresh = () => ({ n: 0, kind: "idle", text: "", img: "", log: [], since: 0, away: false, used: [], askedBy: "" });
const byTag = (d) => String(d.by || "Admin").slice(0, 24).replace(/[[\]]/g, "");
const json = (o, code = 200) => new Response(JSON.stringify(o), {
  status: code, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default async (req) => {
  const store = getStore({ name: "mindreader", consistency: "strong" });
  const route = new URL(req.url).pathname.replace(/^\/api\/?/, "");
  const pass = process.env.ADMIN_PASSWORD;
  const authed = !!pass && req.headers.get("x-pass") === pass;
  let s = (await store.get("state", { type: "json" })) || fresh();
  const save = () => store.setJSON("state", s);

  if (req.method === "GET" && route === "state") {
    if (s.kind === "wait" && Date.now() - s.since >= (s.away ? AUTO_NEXT : AUTO_AFTER)) {
      const left = AUTO.filter((x) => !s.used.includes(x));
      const text = (left.length ? left : AUTO)[Math.floor(Math.random() * (left.length || AUTO.length))];
      s.used.push(text); s.away = true;
      Object.assign(s, { kind: "ask", text, img: "", n: s.n + 1 });
      await save();
    }
    const out = { n: s.n, kind: s.kind, text: s.text, img: s.img };
    if (authed) out.log = s.log;
    return json(out);
  }

  if (req.method === "GET" && route === "aura") {
    // Only the admin can view it; the frame is overwritten each time, never logged.
    if (!authed) return json({ error: "wrong password" }, 401);
    const f = await store.get("aura-frame");
    return json({ frame: f || "", active: f !== null });
  }

  if (req.method === "GET" && route === "img") {
    const id = new URL(req.url).searchParams.get("id") || "";
    if (!/^[\w-]{10,64}$/.test(id)) return new Response("nope", { status: 404 });
    const b64 = await store.get("img-" + id);
    if (!b64) return new Response("nope", { status: 404 });
    return new Response(Buffer.from(b64, "base64"), {
      headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=3600" } });
  }

  if (req.method !== "POST") return json({ error: "not found" }, 404);
  let d; try { d = await req.json(); } catch { return json({ error: "bad request" }, 400); }

  if (route === "restart") { // friend's page calls this on load so a refresh starts fresh
    if (s.kind !== "idle" || s.log.length) { s = Object.assign(fresh(), { n: s.n + 1 }); await save(); }
    return json({ ok: true });
  }

  if (route === "aura") {
    // Friend's browser posts here while aura mode is on. Each call overwrites the
    // one stored frame -- nothing is appended, listed, or kept as a history.
    if (d.stop) { await store.delete("aura-frame"); return json({ ok: true }); }
    const m = (d.frame || "").match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
    if (m && m[1].length < 400000) await store.set("aura-frame", d.frame);
    return json({ ok: true });
  }

  if (route === "answer") {
    if (d.n !== s.n) return json({ ok: true });
    const a = String(d.a).slice(0, 40);
    if (s.kind === "idle" || s.kind === "end") {
      Object.assign(s, { kind: "wait", log: ["Friend started a game"], away: false, used: [], img: "" });
    } else {
      const tag = s.askedBy ? `[${s.askedBy}] ` : "";
      s.log.push(`${tag}${s.text}  ->  ${a}`); s.kind = "wait";
    }
    s.n++; s.since = Date.now();
    await save(); return json({ ok: true });
  }

  if (!authed) return json({ error: "wrong password" }, 401);

  if (route === "say" && ["ask", "guess", "end"].includes(d.kind)) {
    const tag = byTag(d), text = String(d.text || "").slice(0, 300);
    let img = "";
    if (d.kind === "guess" && typeof d.image === "string") {
      const m = d.image.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
      if (m && m[1].length < 2_000_000) {
        img = crypto.randomUUID();
        await store.set("img-" + img, m[1]);
      }
    }
    if (d.kind === "ask") s.askedBy = tag;
    if (d.kind === "guess") s.log.push(`[${tag}] -> guessed: ${text}`);
    if (d.kind === "end") s.log.push(`[${tag}] -> ended the game: ${text}`);
    Object.assign(s, { kind: d.kind, text, img, away: false, n: s.n + 1 });
    await save(); return json({ ok: true });
  }
  if (route === "reset") {
    s = Object.assign(fresh(), { n: s.n + 1 });
    await save(); return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
};

export const config = { path: "/api/*" };
