// GET /api/roles: the public preview for everyone, or the full list for members.
import { ROLES, CHECKED } from "../_roles.js";
import { isMember, json } from "../_member.js";

const TEASER_SIZE = 5;

// today's date in Scotland, as YYYY-MM-DD
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
const daysUntil = (iso, from) => Math.round((Date.parse(iso) - Date.parse(from)) / 864e5);

export async function onRequestGet({ request, env }) {
  const now = today();
  const open = ROLES
    .filter((r) => !r.notYetOpen && (!r.closes || r.closes >= now))
    .map((r) => {
      const left = r.closes ? daysUntil(r.closes, now) : null;
      return { ...r, status: left === null ? "Rolling" : left <= 7 ? "Closing soon" : "Open", daysLeft: left };
    })
    // closing soonest first, then rolling ones
    .sort((a, b) => (a.closes || "9999") .localeCompare(b.closes || "9999"));
  const later = ROLES.filter((r) => r.notYetOpen);

  const sectors = {};
  open.forEach((r) => { sectors[r.sector] = (sectors[r.sector] || 0) + 1; });
  const summary = { open: open.length, employers: new Set(open.map((r) => r.employer)).size, notYetOpen: later.length, sectors, checked: CHECKED };

  if (await isMember(request, env)) return json({ member: true, summary, roles: open, later });

  // Everyone else: just the employer, role and closing date of the next few to close
  const teaser = open.slice(0, TEASER_SIZE).map(({ employer, role, sector, closes, status, daysLeft }) => ({ employer, role, sector, closes, status, daysLeft }));
  return json({ member: false, summary, roles: teaser });
}
