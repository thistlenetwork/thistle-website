// Member code check, shared by the /api functions.
// The code is set in Cloudflare (Settings > Variables and secrets > MEMBER_CODE) so it never sits in this public repo.
// Until that's set, the preview uses PREVIEW_CODE below. Changing MEMBER_CODE logs everyone out: their saved pass
// was made from the old code, so it stops matching and they're asked for the new one.

const PREVIEW_CODE = "PREVIEW-2026";
export const COOKIE = "tn_member";
export const DAYS = 30; // how long a device stays unlocked

const norm = (c) => String(c || "").trim().toUpperCase();
export const memberCode = (env) => norm(env.MEMBER_CODE || PREVIEW_CODE);

// The cookie holds a hash of the code, never the code itself
export const passFor = async (code) => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`thistle-member|${norm(code)}`));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const cookieValue = (request, name) => {
  const m = (request.headers.get("Cookie") || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : null;
};

export const isMember = async (request, env) => cookieValue(request, COOKIE) === (await passFor(memberCode(env)));

export const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store", ...headers } });
