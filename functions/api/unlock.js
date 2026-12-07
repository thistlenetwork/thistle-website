// POST /api/unlock with {"code": "..."}: if the member code is right, this device stays unlocked for 30 days.
// DELETE /api/unlock: locks this device again.
import { memberCode, passFor, COOKIE, DAYS, json } from "../_member.js";

const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

export async function onRequestPost({ request, env }) {
  let code = "";
  try { code = (await request.json()).code; } catch (e) {}
  const tried = await passFor(code);
  if (code && tried === (await passFor(memberCode(env)))) {
    return json({ ok: true }, 200, { "Set-Cookie": cookie(tried, DAYS * 86400) });
  }
  // a short pause on a wrong code makes guessing slow (the finished version also limits tries per device)
  await new Promise((r) => setTimeout(r, 800));
  return json({ ok: false }, 401);
}

export async function onRequestDelete() {
  return json({ ok: true }, 200, { "Set-Cookie": cookie("", 0) });
}
