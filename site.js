/* Thistle Network shared script: header, footer, theme, events data, small widgets. */
(function () {
  // People in the current apprentice WhatsApp community who haven't filled in the sign-up form (196 in the community vs
  // 166 on the form on 2 December 2026). Added to the live form count so the headline matches the community. Worth
  // rechecking against the WhatsApp count every few months, as some of them may fill in the form later.
  const NOT_ON_FORM = 30;
  const FORMS = { aspiring: "https://thistleaspire.zite.so", current: "https://thistlenetwork.zite.so" };
  // Zite ids for the two sign-up forms, so links to them open as a popup instead of a new page.
  const ZITE_IDS = { "https://thistleaspire.zite.so": "mfehit4zc2", "https://thistlenetwork.zite.so": "mji9sucohd" };
  const EMAIL = "general@thistle.network";
  // Partners, shown on the Partners page. One entry each. A partner is an organisation we've done something with,
  // that has agreed to be listed. No dates or one-off details here: partners are shown as ongoing. Add "img" (in assets/, with w and h in pixels) once they've OK'd their logo;
  // until then their name shows instead. Logos need a see-through background; add "imgDark" for a version made for dark mode. "footer: true" also shows the logo in the footer, under "Proud to support".
  const PARTNERS = [
    { name: "Developing the Young Workforce", href: "https://dyw.scot/pledge", img: "assets/dyw-pledge-partner-badge.png", imgDark: "assets/dyw-pledge-partner-badge-white.png", w: 470, h: 142,
      alt: "Developing the Young Workforce – Proud to be a Pledge Partner", footer: true },
    { name: "ILI Group", href: "https://www.ili-energy.com", img: "assets/ili-group-logo.webp", w: 640, h: 333, alt: "ILI Group" },
  ];
  const partnerLogo = (p) => `<a class="partner-logo" href="${p.href}" target="_blank" rel="noopener">${p.img
    ? (p.imgDark
      ? `<img class="logo-l" src="${p.img}" width="${p.w}" height="${p.h}" alt="${esc(p.alt || p.name)}" loading="lazy"><img class="logo-d" src="${p.imgDark}" width="${p.w}" height="${p.h}" alt="${esc(p.alt || p.name)}" loading="lazy">`
      : `<img src="${p.img}" width="${p.w}" height="${p.h}" alt="${esc(p.alt || p.name)}" loading="lazy">`)
    : `<span class="partner-name">${esc(p.name)}</span>`}<span class="sr-only"> (opens in a new tab)</span></a>`;
  const page = document.body.dataset.page || "home";

  // Keep beta and preview copies out of search results; only the real domain is indexed.
  if (!/^(www\.)?thistle\.network$/.test(location.hostname)) {
    const robots = document.createElement("meta");
    robots.name = "robots"; robots.content = "noindex, nofollow";
    document.head.append(robots);
  }

  const store = {
    get(k, d) { try { const v = localStorage.getItem("tn:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("tn:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  // escape text from events.json / stats.js before it goes into the page
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // skip link for keyboard and screen-reader users
  const mainEl = document.querySelector("main");
  let skipEl = null;
  if (mainEl) {
    if (!mainEl.id) mainEl.id = "main";
    mainEl.setAttribute("tabindex", "-1");
    skipEl = document.createElement("a");
    skipEl.className = "skip"; skipEl.href = "#" + mainEl.id; skipEl.textContent = "Skip to content";
  }

  const icon = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-3.9-1.1v6.1c0 3.6-2.7 6.1-6 6.1-3.4 0-5.9-2.7-5.6-6.1.3-3 2.9-5.2 6.1-4.9v3.2c-1.5-.3-2.9.7-2.9 2.1 0 1.3 1 2.3 2.3 2.3 1.4 0 2.4-1 2.4-2.6V3z"/></svg>'
  };

  const nav = [
    ["home", "./", "Home"],
    ["aspiring", "aspiring", "Aspiring"],
    ["current", "current", "Current"],
    ["events", "events", "Events"],
    ["partners", "partners", "Partners"],
    ["about", "about", "About"]
  ];

  const logo = (cls) => `<img class="logo-l ${cls || ""}" src="assets/wordmark-light.png" alt="Thistle Network"><img class="logo-d ${cls || ""}" src="assets/wordmark-dark.png" alt="Thistle Network">`;

  // header
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="./" aria-label="Thistle Network home">${logo()}</a>
    <nav class="nav" id="site-nav" aria-label="Main">${nav.map(([k, h, l]) => `<a href="${h}"${k === "home" ? ' class="nav-home"' : ""}${k === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
    <div class="header-tools">
      <button class="icon-btn" id="theme-btn" type="button" aria-label="Switch colour theme"></button>
      <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">${icon.menu}</button>
      <a class="btn btn-primary" href="join"><span>Register<span class="hide-sm"> to join</span></span></a>
    </div></div>`;
  document.body.prepend(header);
  if (skipEl) document.body.prepend(skipEl); // first thing a keyboard user reaches

  // footer
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap">
    <div class="stack">${logo()}<p style="color:var(--muted);max-width:38ch">A community-led network for current and aspiring apprentices across Scotland.</p>
      <div class="socials">
        <a href="https://uk.linkedin.com/company/thistlenetwork" aria-label="LinkedIn">${icon.linkedin}</a>
        <a href="https://www.instagram.com/thistlenetwork/" aria-label="Instagram">${icon.instagram}</a>
        <a href="https://www.tiktok.com/@thistlenetwork" aria-label="TikTok">${icon.tiktok}</a>
      </div></div>
    ${PARTNERS.filter((p) => p.footer).map((p) => `<div class="footer-pledge"><h2>Proud to support</h2>${partnerLogo(p)}</div>`).join("")}
    <div><h2>Network</h2><ul>
      <li><a href="aspiring">Aspiring apprentices</a></li><li><a href="current">Current apprentices</a></li>
      <li><a href="events">Events</a></li><li><a href="about">About the network</a></li></ul></div>
    <div><h2>Get involved</h2><ul>
      <li><a href="join">Register to join</a></li><li><a href="partners">Partners</a></li>
      <li><a href="about#contact">Contact us</a></li></ul></div>
    <div class="fine"><span>© ${new Date().getFullYear()} The Thistle Network. Made by apprentices, for apprentices, in Scotland.</span>
      <nav aria-label="Policies"><ul class="fine-links"><li><a href="privacy">Privacy policy</a></li></ul></nav></div>
  </div>`;
  document.body.append(footer);

  // theme
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-btn");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const paintTheme = () => { themeBtn.innerHTML = isDark() ? icon.sun : icon.moon; };
  const saved = store.get("theme", null);
  if (saved) root.dataset.theme = saved;
  paintTheme();
  themeBtn.addEventListener("click", () => { const t = isDark() ? "light" : "dark"; root.dataset.theme = t; store.set("theme", t); paintTheme(); });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", paintTheme);

  // mobile menu
  const menuBtn = document.getElementById("menu-btn"), siteNav = document.getElementById("site-nav");
  const setMenu = (open) => {
    siteNav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) siteNav.querySelector("a")?.focus();
  };
  menuBtn.addEventListener("click", () => setMenu(!siteNav.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && siteNav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });


  // toast
  const toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.append(toastEl);
  let tt; const toast = (m) => { toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("show"), 2200); };

  // copy email buttons
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => {
    const text = b.dataset.copy;
    const fallback = () => { const c = b.parentElement.querySelector("code"); if (c) { const r = document.createRange(); r.selectNodeContents(c); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } toast("Selected. Press Ctrl/Cmd+C to copy"); };
    try { navigator.clipboard.writeText(text).then(() => toast("Copied " + text), fallback); } catch (e) { fallback(); }
  }));

  // events data
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const parseDate = (d) => d ? new Date(d + "T18:00:00") : null;
  let eventsPromise;
  const loadEvents = () => eventsPromise || (eventsPromise = fetch("events.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => j.events));

  // an event is past once its date has gone; undated events are upcoming with the date to be confirmed
  const isPast = (e) => !!e.date && parseDate(e.date) < new Date();
  const nextEvent = (events) => events.filter((e) => e.date && !isPast(e)).sort((a, b) => parseDate(a.date) - parseDate(b.date))[0];
  const eventTotals = (events) => {
    const past = events.filter(isPast);
    const came = past.reduce((a, e) => a + (e.attended || 0), 0);
    const biggest = past.reduce((a, e) => ((e.attended || 0) > (a?.attended || 0) ? e : a), null);
    // "last time out" only uses events whose attendance has been filled in
    const last = past.filter((e) => Number.isFinite(e.attended)).sort((a, b) => parseDate(b.date) - parseDate(a.date))[0];
    return { past, came, biggest, last };
  };

  const startCountdown = (el, ev) => {
    const target = parseDate(ev.date);
    const units = [["days", 864e5], ["hrs", 36e5], ["mins", 6e4], ["secs", 1e3]];
    el.innerHTML = units.map(([u]) => `<div><b data-u="${u}">0</b><small>${u}</small></div>`).join("");
    const tick = () => {
      let ms = Math.max(0, target - new Date());
      units.forEach(([u, size]) => { const v = Math.floor(ms / size); ms -= v * size; el.querySelector(`[data-u="${u}"]`).textContent = u === "days" ? v : String(v).padStart(2, "0"); });
    };
    tick(); setInterval(tick, 1000);
  };

  const fmtLong = (d) => parseDate(d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  // who an event is for: "current", "aspiring" or "all" (set as "for" in events.json; missing means current)
  const AUDIENCE = { current: ["pill-current", "Current apprentices"], aspiring: ["pill-aspiring", "Aspiring apprentices"], all: ["pill-plain", "Open to all"] };
  const audienceOf = (e) => (e.for in AUDIENCE ? e.for : "current");
  const forAudience = (events, who) => !who || who === "all" ? events : events.filter((e) => audienceOf(e) === who || audienceOf(e) === "all");
  const signUpFor = (e) => e.cta || (audienceOf(e) === "aspiring" ? FORMS.aspiring : FORMS.current);

  // time, venue and ages, shown when events.json has them (costs are never shown)
  const facts = (e) => {
    const f = [e.time && `Time: ${esc(e.time)}`, e.venue && `Venue: ${esc(e.venue)}`, e.ages && `Ages: ${esc(e.ages)}`].filter(Boolean);
    return f.length ? `<div class="facts">${f.map((x) => `<span>${x}</span>`).join("")}</div>` : "";
  };

  const eventRow = (e) => {
    const d = e.date ? parseDate(e.date) : null, past = isPast(e), [cls, who] = AUDIENCE[audienceOf(e)];
    let status;
    if (past) status = `<div class="status"><b style="color:var(--ink)">${esc(e.attended)}</b> came</div>`;
    else if (e.spaces && e.spaces.full) status = `<div class="status"><b style="color:var(--ink)">Sold out</b></div>`;
    else {
      // spaces left, filled in hourly by the deploy from the event's Zite form (see update-spaces.mjs)
      const left = e.spaces && Number.isFinite(e.spaces.left) ? e.spaces.left : null;
      const spacesLine = left === null ? "" : `<small class="spaces">${left === 1 ? "1 space left" : `${left} spaces left`}</small>`;
      status = `<div class="status"><a class="btn btn-ghost" href="${esc(signUpFor(e))}">${e.cta ? "Sign up" : "Register interest"}<span class="sr-only"> for ${esc(e.title)}</span></a>${spacesLine}</div>`;
    }
    // kept to the minimum: who it's for, the name, one line of when and where, and the button
    const when = d ? [d.toLocaleDateString("en-GB", { weekday: "short" }), past ? "" : e.time, e.place].filter(Boolean).join(" · ") : `Date to be confirmed · ${e.place}`;
    return `<article class="event">
      <div class="date">${d ? `<b>${d.getDate()}</b><small>${MONTHS[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ` ${d.getFullYear()}` : ""}</small>` : `<b>TBC</b>`}</div>
      <div class="event-main"><span class="event-who ${cls}">${who}</span><h3>${esc(e.title)}</h3><p class="event-when">${esc(when)}</p></div>
      ${status}</article>`;
  };

  window.TN = { FORMS, EMAIL, store, toast, icon, esc, loadEvents, nextEvent, eventTotals, isPast, startCountdown, eventRow, fmtLong, parseDate, audienceOf, forAudience, AUDIENCE };

  // shared "next event" block (home, aspiring, current, events); data-next-event="all" | "current" | "aspiring"
  const nextBox = document.querySelector("[data-next-event]");
  if (nextBox) {
    const who = nextBox.dataset.nextEvent || "all";
    loadEvents().then((allEvents) => {
      const events = forAudience(allEvents, who);
      const ev = nextEvent(events), t = eventTotals(events);
      const more = `<div><a class="btn btn-purple" href="events">See all events ${icon.arrow}</a></div>`;
      if (ev) {
        // kept to the minimum: who it's for, the name, one line of when and where, and the buttons
        const [, whoLabel] = AUDIENCE[audienceOf(ev)];
        const when = [parseDate(ev.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" }), ev.time, ev.place].filter(Boolean).join(" · ");
        nextBox.innerHTML = `<div class="stack"><span class="eyebrow">Next event · ${whoLabel}</span><h2>${esc(ev.title)}</h2><p class="next-when">${esc(when)}</p><div class="hero-actions"><a class="btn btn-primary" href="${esc(signUpFor(ev))}">Sign up<span class="sr-only"> for ${esc(ev.title)}</span></a><a class="btn btn-ghost" href="events">All events</a></div></div><div class="countdown" aria-label="Time until ${esc(ev.title)}"></div>`;
        startCountdown(nextBox.querySelector(".countdown"), ev);
        return;
      }
      const tbc = events.find((e) => !e.date);
      const lastLine = t.last ? ` Last time out, ${esc(t.last.attended)} came to ${esc(t.last.title)}.` : "";
      const hearFirst = who === "aspiring"
        ? `Follow us on social media to hear first, or join the community.`
        : `Follow us on social media to hear first, or join the community.`;
      const aspiringBtn = who === "aspiring" ? `<div class="hero-actions"><a class="btn btn-primary" href="${FORMS.aspiring}">Register as aspiring</a><a class="btn btn-ghost" href="events">See all events</a></div>` : more;
      nextBox.innerHTML = tbc
        ? `<div class="stack"><span class="eyebrow">Next up in ${esc(tbc.place)}, date coming soon</span><h2>${esc(tbc.title)}</h2><p class="lede">${esc(tbc.blurb)}${lastLine}</p>${facts(tbc)}${more}</div>`
        : `<div class="stack"><span class="eyebrow">Next event</span><h2>New dates coming soon</h2><p class="lede">${hearFirst}${lastLine}</p>${aspiringBtn}</div>`;
      if (t.past.length) nextBox.insertAdjacentHTML("beforeend", `<div class="countdown" aria-label="Events so far"><div><b>${t.past.length}</b><small>events</small></div><div><b>${t.came}</b><small>spots filled</small></div></div>`);
    }).catch(() => { nextBox.innerHTML = `<p class="lede">Events didn't load. Refresh the page to try again.</p>`; });
  }

  // Partners page
  document.querySelectorAll("[data-partners]").forEach((el) => {
    el.innerHTML = PARTNERS.map((p) => `<li class="partner">${partnerLogo(p)}<h3>${esc(p.name)}</h3></li>`).join("");
  });
  const doneEls = document.querySelectorAll("[data-events-done]");
  if (doneEls.length) loadEvents().then((all) => {
    const t = eventTotals(all);
    doneEls.forEach((el) => { el.textContent = el.dataset.eventsDone === "spots" ? t.came : t.past.length; });
  }).catch(() => {});


  // Member map on the home page: a dot for each town or city on the sign-up form (names only, no numbers).
  // To place a new town, add its latitude and longitude here; until then it's left off the map.
  const PLACE_COORDS = {
    Aberdeen: [57.15, -2.09], Airdrie: [55.87, -3.98], Alloa: [56.12, -3.79], Arbroath: [56.56, -2.58], Armadale: [55.90, -3.70], Aviemore: [57.19, -3.83],
    Ayr: [55.46, -4.63], Balloch: [56.00, -4.58], Banff: [57.67, -2.52], Bathgate: [55.90, -3.64], Bearsden: [55.92, -4.33], Brechin: [56.73, -2.66],
    Buckie: [57.68, -2.96], Cambuslang: [55.81, -4.16], Carluke: [55.74, -3.84], Carnoustie: [56.50, -2.71], Clydebank: [55.90, -4.40], Coatbridge: [55.86, -4.03],
    Crieff: [56.37, -3.84], Cumbernauld: [55.95, -3.99], Dalkeith: [55.89, -3.07], Dumbarton: [55.94, -4.57], Dumfries: [55.07, -3.61], Dunbar: [56.00, -2.52],
    Dundee: [56.46, -2.97], Dunfermline: [56.07, -3.45], Dunoon: [55.95, -4.93], "East Kilbride": [55.76, -4.18], Edinburgh: [55.95, -3.19], Elgin: [57.65, -3.32],
    Ellon: [57.37, -2.07], Falkirk: [56.00, -3.78], Forfar: [56.64, -2.89], Forres: [57.61, -3.61], "Fort William": [56.82, -5.11], Fraserburgh: [57.69, -2.00],
    Galashiels: [55.62, -2.81], Glasgow: [55.86, -4.25], Glenrothes: [56.20, -3.18], Gourock: [55.96, -4.82], Grangemouth: [56.01, -3.72], Greenock: [55.95, -4.76],
    Haddington: [55.96, -2.78], Hamilton: [55.78, -4.04], Hawick: [55.42, -2.79], Helensburgh: [56.00, -4.73], Huntly: [57.45, -2.79], Inverness: [57.48, -4.22],
    Inverurie: [57.28, -2.38], Irvine: [55.61, -4.67], Johnstone: [55.83, -4.52], Keith: [57.54, -2.95], Kilmarnock: [55.61, -4.50], Kirkcaldy: [56.11, -3.16],
    Kirkintilloch: [55.94, -4.15], Kirkwall: [58.98, -2.96], Lanark: [55.67, -3.78], Largs: [55.79, -4.87], Larkhall: [55.74, -3.97], Lerwick: [60.15, -1.15],
    Linlithgow: [55.98, -3.60], Livingston: [55.89, -3.52], Milngavie: [55.94, -4.32], Montrose: [56.71, -2.47], Motherwell: [55.79, -3.99], Musselburgh: [55.94, -3.05],
    Nairn: [57.59, -3.87], "North Berwick": [56.06, -2.72], Oban: [56.41, -5.47], Paisley: [55.85, -4.42], Peebles: [55.65, -3.19], Penicuik: [55.83, -3.22],
    Perth: [56.40, -3.43], Peterhead: [57.51, -1.80], Pitlochry: [56.70, -3.73], "Port Glasgow": [55.93, -4.69], Prestwick: [55.50, -4.61], Renfrew: [55.87, -4.39],
    Rutherglen: [55.83, -4.21], "St Andrews": [56.34, -2.80], Stirling: [56.12, -3.94], Stonehaven: [56.96, -2.21], Stornoway: [58.21, -6.39], Thurso: [58.59, -3.52],
    Troon: [55.54, -4.66], Westhill: [57.15, -2.28], Wick: [58.44, -3.09], Wishaw: [55.77, -3.92],
  };
  const map = document.querySelector("[data-member-map]");
  if (map) {
    const K = Math.cos(57 * Math.PI / 180), SX = 137.705884, MIN_X = -8.7, MAX_Y = 60.9;
    const names = ((window.TN_STATS || {}).placeNames || []).filter((n) => PLACE_COORDS[n]);
    const dots = map.querySelector(".m-dots"), tip = map.querySelector(".m-tip"), box = tip.querySelector("rect"), txt = tip.querySelector("text");
    dots.innerHTML = names.map((n) => {
      const [lat, lon] = PLACE_COORDS[n];
      return `<circle cx="${((lon - MIN_X) * K * SX).toFixed(1)}" cy="${((MAX_Y - lat) * SX).toFixed(1)}" r="9" tabindex="0" role="button" aria-label="${esc(n)}" data-place="${esc(n)}"></circle>`;
    }).join("");
    // the description goes in aria-label, which screen readers read out but browsers don't show as a hover tooltip
    map.setAttribute("aria-label", names.length ? `Map of Scotland with members in ${names.join(", ")}` : "Map of Scotland");
    const all = [...dots.querySelectorAll("[data-place]")];
    let pinned = null;
    const show = (dot) => {
      const x = +dot.getAttribute("cx"), y = +dot.getAttribute("cy");
      txt.textContent = dot.dataset.place;
      const w = txt.getComputedTextLength() + 24, h = 34, W = map.viewBox.baseVal.width;
      const left = Math.min(Math.max(x - w / 2, 4), W - w - 4), top = y - h - 14;
      box.setAttribute("x", left); box.setAttribute("y", top); box.setAttribute("width", w); box.setAttribute("height", h);
      txt.setAttribute("x", left + w / 2); txt.setAttribute("y", top + h / 2 + 6);
      tip.classList.add("on"); all.forEach((d) => d.classList.toggle("active", d === dot));
    };
    const hide = () => { pinned = null; tip.classList.remove("on"); all.forEach((d) => d.classList.remove("active")); };
    // a tap picks the nearest dot, so the close-together ones round Glasgow and Edinburgh are easy to hit on a phone
    const nearest = (e) => {
      const pt = map.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(map.getScreenCTM().inverse());
      let best = null, bd = 900; // within 30 map units
      all.forEach((d) => { const dx = d.getAttribute("cx") - p.x, dy = d.getAttribute("cy") - p.y, dist = dx * dx + dy * dy; if (dist < bd) { bd = dist; best = d; } });
      return best;
    };
    map.addEventListener("click", (e) => { const d = nearest(e); if (d) { pinned = d; show(d); } else hide(); });
    map.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const d = e.target.closest("[data-place]"); if (d) show(d); else if (pinned) show(pinned); else hide(); });
    map.addEventListener("pointerleave", () => { if (pinned) show(pinned); else hide(); });
    map.addEventListener("focusin", (e) => { const d = e.target.closest("[data-place]"); if (d) show(d); });
    map.addEventListener("keydown", (e) => { const d = e.target.closest("[data-place]"); if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pinned = d; show(d); } if (e.key === "Escape") hide(); });
    document.addEventListener("click", (e) => { if (!map.contains(e.target)) hide(); });

    // heading runs through every place, north to south, lighting each dot as it goes, then settles on "across Scotland"
    const swap = document.querySelector("[data-map-swap]");
    const order = [...all].sort((a, b) => a.getAttribute("cy") - b.getAttribute("cy"));
    if (swap && order.length > 1 && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let timer = null, i = 0, done = false;
      const say = (t) => { swap.textContent = t; swap.classList.remove("in"); void swap.offsetWidth; swap.classList.add("in"); };
      const finish = () => {
        if (done) return; done = true; clearInterval(timer);
        map.classList.remove("filling"); order.forEach((d) => d.classList.remove("lit", "active"));
        say("across Scotland");
      };
      const step = () => {
        if (i >= order.length) return finish();
        const d = order[i++];
        order.forEach((o) => o.classList.remove("active"));
        d.classList.add("lit", "active");
        say("in " + d.dataset.place);
      };
      map.classList.add("filling");
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { io.disconnect(); step(); timer = setInterval(step, 1000); }
      }, { threshold: 0.4 });
      io.observe(map);
      // if someone starts using the map, stop the run so the two don't fight
      ["pointerdown", "focusin"].forEach((ev) => map.addEventListener(ev, () => { io.disconnect(); finish(); }, true));
    }
  }

  // network numbers, from stats.js (generated by update-stats.py)
  const S = window.TN_STATS;
  if (S) {
    const longDate = (iso, opts) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", opts);
    const nums = {
      members: S.members + NOT_ON_FORM, employers: S.employers, places: S.places, providers: S.providers, last30: S.last30,
      friendShare: S.friendShare, graduateShare: S.graduateShare, firstMonth: S.growth[0].total, aspiring: S.aspiring || 0,
      moreEmployers: S.employers - S.namedEmployers.length
    };
    const words = { since: longDate(S.since, { month: "long", year: "numeric" }), updated: longDate(S.updated, { day: "numeric", month: "long", year: "numeric" }) };
    document.querySelectorAll("[data-stat]").forEach((el) => {
      const k = el.dataset.stat;
      if (k in nums) { el.textContent = nums[k]; el.dataset.count = nums[k]; }
      else if (k in words) el.textContent = words[k];
    });

    // employer strip
    document.querySelectorAll("[data-employers]").forEach((el) => {
      const items = (dup) => [`<span class="lead${dup}">Our members work at</span>`, ...S.namedEmployers.map((n) => `<span class="${dup}">${esc(n)}</span>`), `<span class="${dup}">and ${nums.moreEmployers} more</span>`].join("");
      el.innerHTML = items("") + items(" dup"); // second copy makes the loop seamless; hidden when motion is reduced
    });

    // cumulative growth chart
    document.querySelectorAll("[data-growth]").forEach((el) => {
      const pts = S.growth, W = 640, H = 250, L = 34, R = 50, T = 34, B = 30;
      const max = Math.max(...pts.map((p) => p.total)), top = Math.ceil(max / 50) * 50;
      const x = (i) => L + (i * (W - L - R)) / (pts.length - 1);
      const y = (v) => T + (1 - v / top) * (H - T - B);
      const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.total).toFixed(1)}`).join("");
      const area = `${line}L${x(pts.length - 1)},${y(0)}L${x(0)},${y(0)}Z`;
      const ticks = []; for (let v = 0; v <= top; v += 50) ticks.push(v);
      const mon = (m) => new Date(m + "-15T12:00:00").toLocaleDateString("en-GB", { month: "short" });
      const last = pts[pts.length - 1];
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Members grew from ${pts[0].total} in ${mon(pts[0].month)} to ${last.total} in ${mon(last.month)}">
        <defs><linearGradient id="g-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--n-green);stop-opacity:.4"/><stop offset="1" style="stop-color:var(--n-green);stop-opacity:0"/></linearGradient></defs>
        ${ticks.map((v) => `<line class="g-grid" x1="${L}" x2="${W - R + 10}" y1="${y(v)}" y2="${y(v)}"/><text class="g-lbl" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}
        <path class="g-area" d="${area}"/>
        <path class="g-line" d="${line}" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:0"/>
        ${pts.map((p, i) => `<text class="g-lbl" x="${x(i)}" y="${H - 6}" text-anchor="middle">${mon(p.month)}</text>`).join("")}
        <circle class="g-dot" cx="${x(pts.length - 1)}" cy="${y(last.total)}" r="7"/>
        <text class="g-end" x="${x(pts.length - 1) + 12}" y="${y(last.total) - 10}">${last.total}</text>
      </svg>`;
      const path = el.querySelector(".g-line");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
        new IntersectionObserver((entries, obs) => {
          if (!entries[0].isIntersecting) return;
          obs.disconnect();
          path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1400, easing: "cubic-bezier(.3,.7,.2,1)" });
        }, { threshold: 0.4 }).observe(el);
      }
    });

    // bar breakdowns
    // counts under 3 are folded into "Other" so no small group can be singled out
    const label = { Other: "Other fields" };
    const MIN = 3;
    document.querySelectorAll("[data-breakdown]").forEach((el) => {
      const raw = S[el.dataset.breakdown] || [];
      const small = raw.filter((r) => r[1] < MIN).reduce((a, r) => a + r[1], 0);
      const rows = raw.filter((r) => r[1] >= MIN);
      if (small) { const o = rows.find((r) => r[0] === "Other"); if (o) o[1] += small; else rows.push(["Other", small]); }
      const max = Math.max(...rows.map((r) => r[1]));
      const otherName = el.dataset.breakdown === "sectors" ? "Other fields" : "Other";
      el.innerHTML = rows.map(([n, c]) => `<div class="row"><span>${n === "Other" ? otherName : esc(label[n] || n)}</span><b>${c}</b><div class="track"><i style="width:${(c / max) * 100}%"></i></div></div>`).join("");
    });
    document.querySelectorAll("[data-routes]").forEach((el) => {
      // bar segments carry no text (a narrow segment would clip it); labels go in a key underneath
      const pct = (c) => Math.round((c / S.members) * 100);
      el.innerHTML = S.routes.map(([n, c]) => `<div style="width:${(c / S.members) * 100}%"></div>`).join("");
      el.setAttribute("aria-hidden", "true");
      el.insertAdjacentHTML("afterend", `<ul class="split-key">${S.routes.map(([n, c]) => `<li>${esc(n)} <b>${pct(c)}%</b></li>`).join("")}</ul>`);
    });
  }

  // count-up numbers: they rest on their final value and count up once scrolled into view
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const run = (el) => {
      const end = +el.dataset.count, t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: 0.6 });
    counters.forEach((el) => io.observe(el));
  }

  // Sign-up forms open in our own popup, with the Zite form inside. To make it open straight away, the form starts
  // loading in the background once a form button is on screen (only after the page has loaded, and not on data saver
  // or a slow connection). Closing the popup keeps the form, so anything typed is still there when it's reopened.
  // Without this script, or if something goes wrong, the buttons are normal links to the form page.
  const FORM_TITLES = { mji9sucohd: "Join as a current apprentice", mfehit4zc2: "Join as an aspiring apprentice" };
  const formId = (a) => ZITE_IDS[(a.getAttribute("href") || "").replace(/\/+$/, "")];
  const pops = {};
  let lastLink = null;
  const formSrc = (id) => {
    const u = new URL(`https://${id}.zite.so/`);
    new URL(location.href).searchParams.forEach((v, k) => u.searchParams.append(k, v)); // pass on e.g. ?ref= from the page address
    u.searchParams.set("fillout-embed-type", "popup");
    u.searchParams.set("fillout-embed-parent-page", location.href.split("#")[0]);
    return u.toString();
  };
  const closePop = (p) => {
    p.el.hidden = true;
    document.documentElement.classList.remove("form-open");
    document.removeEventListener("keydown", p.onKey);
    if (lastLink) lastLink.focus();
  };
  const getPop = (id) => {
    if (pops[id]) return pops[id];
    const el = document.createElement("div");
    el.className = "form-pop"; el.hidden = true;
    el.innerHTML = `<div class="form-pop-panel" role="dialog" aria-modal="true" aria-labelledby="fp-${id}">
      <div class="form-pop-bar"><h2 id="fp-${id}">${esc(FORM_TITLES[id] || "Join the network")}</h2>
        <button class="icon-btn form-pop-close" type="button" aria-label="Close form"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="form-pop-body">
        <div class="form-pop-wait" role="status"><img class="logo-l" src="assets/emblem-light.png" alt=""><img class="logo-d" src="assets/emblem-dark.png" alt=""><p>Loading your form…</p>
          <p class="form-pop-slow" hidden>Taking a while? <a target="_blank" rel="noopener">Open the form in a new tab</a>.</p></div>
      </div></div>`;
    document.body.append(el);
    const p = { el, id, loaded: false, frame: null };
    el.querySelector(".form-pop-close").addEventListener("click", () => closePop(p));
    el.addEventListener("click", (e) => { if (e.target === el) closePop(p); }); // tap outside the form to close
    p.onKey = (e) => {
      if (e.key === "Escape") return closePop(p);
      if (e.key === "Tab") { // keep keyboard focus inside the popup
        const f = [...el.querySelectorAll("button, a[href], iframe")].filter((x) => x.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    return (pops[id] = p);
  };
  const warm = (id) => {
    const p = getPop(id);
    if (p.frame) return p;
    const f = (p.frame = document.createElement("iframe")); // src is set before it's added, so the only load event is the form's
    f.title = FORM_TITLES[id] || "Sign-up form";
    f.allow = "camera; microphone; geolocation";
    f.src = formSrc(id);
    f.addEventListener("load", () => { p.loaded = true; p.el.classList.add("ready"); });
    p.el.querySelector(".form-pop-body").append(f);
    return p;
  };
  const openPop = (a) => {
    const id = formId(a), p = warm(id);
    lastLink = a;
    p.el.querySelector(".form-pop-slow a").href = a.href;
    p.el.hidden = false;
    document.documentElement.classList.add("form-open");
    document.addEventListener("keydown", p.onKey);
    p.el.querySelector(".form-pop-close").focus();
    if (!p.loaded) setTimeout(() => { if (!p.loaded) p.el.querySelector(".form-pop-slow").hidden = false; }, 8000);
  };
  const formLink = (e) => { const a = e.target.closest && e.target.closest("a[href]"); return a && formId(a) ? a : null; };
  document.addEventListener("click", (e) => {
    const a = formLink(e);
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return; // new tab or window: normal link
    e.preventDefault();
    openPop(a);
  });
  // load early on intent (pointing at, touching or tabbing to a button) ...
  ["pointerover", "touchstart", "focusin"].forEach((t) => document.addEventListener(t, (e) => { const a = formLink(e); if (a) warm(formId(a)); }, { passive: true }));
  // ... or once a form button is on screen, after the page has loaded, unless the connection is slow or on data saver
  const conn = navigator.connection || {};
  const easyConnection = !conn.saveData && !/(^|-)2g$/.test(conn.effectiveType || "");
  if (easyConnection && "IntersectionObserver" in window) {
    const watch = () => {
      const seen = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { seen.unobserve(en.target); warm(formId(en.target)); }
      }));
      document.querySelectorAll("a[href]").forEach((a) => { if (formId(a)) seen.observe(a); });
    };
    const later = () => (window.requestIdleCallback ? requestIdleCallback(watch, { timeout: 2500 }) : setTimeout(watch, 800));
    document.readyState === "complete" ? later() : addEventListener("load", later);
  }
})();
