/* 20261225c: Featured Release Banner + "What's New" feed, both driven by updates.json.
   To add a release later, add an entry at the top of "entries" in updates.json (and edit "featured" for the banner). */
(function () {
  const banner = document.getElementById("release-banner");
  const feed = document.getElementById("whats-new-feed");
  if (!banner && !feed) return;

  const INITIAL = 5;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeHref = (h) => {
    const s = String(h || "");
    if (/onrender\.com/i.test(s)) return "";
    if (/^https:\/\//i.test(s) || /^[a-z0-9_./#-]+$/i.test(s)) return s;
    return "";
  };
  const fmtDate = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    return m ? MONTHS[+m[2] - 1] + " " + (+m[3]) + ", " + m[1] : esc(iso);
  };
  const linkHTML = (l, fallbackStyle) => {
    const href = safeHref(l && l.href);
    if (!href || !l.label) return "";
    const style = l.style || fallbackStyle || "ghost";
    const cls = style === "primary" ? "btn btn-primary" : "btn btn-ghost";
    return '<a class="' + cls + '" href="' + esc(href) + '"' + (/^(\.\/)?#/.test(href) ? "" : ' target="_blank" rel="noopener noreferrer"') + (l.download ? " download" : "") + ">" + esc(l.label) + "</a>";
  };

  fetch("./updates.json", { cache: "no-cache" })
    .then((res) => { if (!res.ok) throw new Error("updates.json " + res.status); return res.json(); })
    .then((data) => {
      const apps = Array.isArray(data.apps) ? data.apps : [];
      const appById = {};
      apps.forEach((a) => { appById[a.id] = a; });
      if (banner) renderBanner(data.featured, appById);
      if (feed) renderFeed(data, apps, appById);
    })
    .catch(() => {
      if (banner) banner.hidden = true;
      const list = document.getElementById("wn-list");
      if (list) list.innerHTML = '<li class="wn-empty">Updates could not be loaded right now. Please refresh the page.</li>';
    });

  function renderBanner(f, appById) {
    if (!f || !Array.isArray(f.items) || !f.items.length) { banner.hidden = true; return; }
    const items = f.items.map((it) => {
      const app = appById[it.app] || {};
      const links = (it.links || []).map((l) => linkHTML(l)).join("");
      return '<li class="rb-item" data-app="' + esc(it.app) + '">' +
        (app.icon ? '<img src="' + esc(app.icon) + '" alt="" width="44" height="44" loading="lazy">' : "") +
        '<div class="rb-copy"><h3>' + esc(it.title || app.name || "") + "</h3><p>" + esc(it.text || "") + "</p>" +
        (links ? '<div class="rb-links">' + links + "</div>" : "") + "</div></li>";
    }).join("");
    banner.innerHTML =
      '<div class="rb-head"><div>' +
      '<p class="kicker"><i></i> ' + esc(f.kicker || "Featured release") + (f.date ? ' <span class="rb-date">· ' + fmtDate(f.date) + "</span>" : "") + "</p>" +
      '<h2 id="release-title">' + esc(f.title || "") + "</h2>" +
      (f.summary ? '<p class="rb-summary">' + esc(f.summary) + "</p>" : "") +
      '</div><a class="btn btn-ghost rb-jump" href="#whats-new">See all updates</a></div>' +
      '<ul class="rb-grid" role="list">' + items + "</ul>";
    banner.hidden = false;
  }

  function renderFeed(data, apps, appById) {
    const entries = (Array.isArray(data.entries) ? data.entries : [])
      .filter((e) => e && e.date && appById[e.app])
      .slice()
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const filters = document.getElementById("wn-filters");
    const list = document.getElementById("wn-list");
    const more = document.getElementById("wn-more");
    const status = document.getElementById("wn-status");
    let current = "all";
    let expanded = false;

    const used = apps.filter((a) => entries.some((e) => e.app === a.id));
    filters.innerHTML = [{ id: "all", name: "All apps" }].concat(used).map((a) =>
      '<button type="button" class="chip" data-wn-filter="' + esc(a.id) + '" aria-pressed="' + (a.id === "all") + '">' + esc(a.name) + "</button>"
    ).join("");

    const entryHTML = (e) => {
      const app = appById[e.app] || {};
      const links = (e.links || []).map((l) => linkHTML(l, "ghost")).join("");
      const notes = (e.notes || []).map((n) => "<li>" + esc(n) + "</li>").join("");
      return '<li class="wn-entry" data-app="' + esc(e.app) + '">' +
        '<details class="wn-details" open><summary>' +
        (app.icon ? '<img src="' + esc(app.icon) + '" alt="" width="36" height="36" loading="lazy">' : "") +
        '<span class="wn-title"><span class="wn-app">' + esc(app.name || e.app) + (e.version ? ' <span class="wn-ver">' + esc(e.version) + "</span>" : "") + "</span>" +
        '<span class="wn-name">' + esc(e.title || "") + "</span></span>" +
        '<time class="wn-date" datetime="' + esc(e.date) + '">' + fmtDate(e.date) + "</time>" +
        '<span class="wn-caret" aria-hidden="true"></span>' +
        "</summary>" +
        (notes ? '<ul class="wn-notes">' + notes + "</ul>" : "") +
        (links ? '<div class="wn-links">' + links + "</div>" : "") +
        "</details></li>";
    };

    const paint = () => {
      const shown = entries.filter((e) => current === "all" || e.app === current);
      const visible = expanded ? shown : shown.slice(0, INITIAL);
      list.innerHTML = visible.length ? visible.map(entryHTML).join("") : '<li class="wn-empty">No updates for this app yet.</li>';
      // On phones, collapse older entries so the feed stays short; the newest stays open.
      if (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) {
        list.querySelectorAll(".wn-details").forEach((d, i) => { if (i > 0) d.open = false; });
      }
      const hiddenCount = shown.length - visible.length;
      more.hidden = hiddenCount <= 0 && !expanded;
      more.textContent = expanded ? "Show fewer updates" : "Show " + hiddenCount + " earlier update" + (hiddenCount === 1 ? "" : "s");
      more.setAttribute("aria-expanded", String(expanded));
      filters.querySelectorAll("[data-wn-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-wn-filter") === current)));
      if (status) {
        const label = current === "all" ? "all apps" : (appById[current] || {}).name;
        status.textContent = "Showing " + visible.length + " of " + shown.length + " update" + (shown.length === 1 ? "" : "s") + " for " + label + ".";
      }
    };

    filters.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-wn-filter]");
      if (!b) return;
      current = b.getAttribute("data-wn-filter");
      expanded = false;
      paint();
    });
    more.addEventListener("click", () => { expanded = !expanded; paint(); });

    // Deep link: #whats-new?app=nova-code or ?updates=nova-code
    const q = new URLSearchParams(location.search).get("updates");
    if (q && appById[q]) current = q;
    paint();
    feed.hidden = false;
  }
})();
