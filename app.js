const NOVA_APK = "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx.apk";
const DESKTOP_BUILDS = {
  "nova-linx": {
    win: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx-setup.exe",
    lin: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx.AppImage",
    macArm: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx-mac-arm64.zip",
    macIntel: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx-mac-x64.zip",
    page: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/tag/downloads",
  },
  "nova-linx-android": {
    win: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx-setup.exe",
    lin: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx.AppImage",
    macArm: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx-mac-arm64.zip",
    macIntel: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-linx-mac-x64.zip",
    page: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/tag/downloads",
  },
  "nova-code": {
    win: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-code-setup.exe",
    lin: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-code.AppImage",
    macArm: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-code-mac-arm64.zip",
    macIntel: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-code-mac-x64.zip",
  },
  animesoul: {
    win: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/animesoul-setup.exe",
    lin: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/animesoul.AppImage",
    macArm: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/animesoul-mac-arm64.zip",
    macIntel: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/animesoul-mac-x64.zip",
  },
};

const APPS = [
  {
    id: "nova-linx",
    name: "Nova Linx",
    category: "Assistant",
    blurb: "Your fast, friendly AI assistant, for everyone, everywhere — now with Lite Mode, offline chats, and one-tap prompts.",
    description:
      "Nova Linx is a free AI chat assistant from Pixal Pulse Studio, for everyone, everywhere. Ask anything, get homework and math help, create pictures and videos, build apps, and talk by voice in the language you use. Lite Mode turns on by itself on slow networks and basic phones, or you can toggle it. Chats stay saved on your device if the connection drops, with a Clear History button. One-tap prompt chips sit above the message box, and every reply has Save Output and Listen.",
    icon: "icons/apps/nova-linx.png",
    whatsNew: [
      "Lite Mode for slow networks and basic phones — auto or manual",
      "Chats stay on this device, with a Clear History button",
      "One-tap prompt chips: homework, app builder, image/video, short answers",
      "Save Output as .txt or .html, and Listen to any reply",
    ],
    screenshots: [
      { src: "screenshots/nova-linx/phone-home.webp", alt: "Nova Linx home with Lite Mode and prompt chips on a phone", form: "phone" },
      { src: "screenshots/nova-linx/phone-chips.webp", alt: "One-tap prompt chips and the message box on a phone", form: "phone" },
      { src: "screenshots/nova-linx/phone-menu.webp", alt: "Nova Linx side menu and Explore", form: "phone" },
      { src: "screenshots/nova-linx/phone-images.webp", alt: "Nova Linx Images, with picture templates", form: "phone" },
      { src: "screenshots/nova-linx/desktop-home.webp", alt: "Nova Linx on a computer, with prompt chips and Lite Mode", form: "desktop" },
    ],
    action: { label: "Open", href: "https://lumenaiassistant.com", type: "open" },
    android: { kind: "file", label: "Download for Android", href: NOVA_APK },
    desktop: { kind: "file", label: "Download for laptop/PC" },
    featured: true,
    isNew: true,
    showApi: true,
  },
  {
    id: "nova-linx-android",
    name: "Nova Linx for Android",
    category: "Android",
    blurb: "The full Nova Linx app for your phone, for everyone, everywhere, with a home-screen widget.",
    description:
      "Download the official Nova Linx APK for Android 7.0 and up, for people on every continent. Install the app, then add the home-screen widget: tap the N to ask, tap the wave for voice. A desktop app is also listed on the download page.",
    icon: "icons/apps/nova-linx-android.png",
    screenshots: [
      { src: "screenshots/nova-linx-android/phone-top.webp", alt: "Download page for the Android app", form: "phone" },
      { src: "screenshots/nova-linx-android/phone-computers.webp", alt: "Windows, Linux and Mac downloads", form: "phone" },
      { src: "screenshots/nova-linx-android/desktop-top.webp", alt: "Download page on a computer", form: "desktop" },
    ],
    action: { label: "Download", href: NOVA_APK, type: "download" },
    android: { kind: "file", label: "Download for Android", href: NOVA_APK },
    desktop: { kind: "file", label: "Download for laptop/PC" },
    featured: false,
    isNew: false,
  },
  {
    id: "nova-linx-api",
    name: "Nova Linx API keys",
    category: "Developer",
    blurb: "Create API keys and add Nova chat, pictures and video to your own apps.",
    description:
      "Open the developer page to create a personal API key. Keys belong to your Nova Linx account. Calls made with a key use your plan and your daily limits.",
    icon: "icons/apps/nova-linx-api.png",
    screenshots: [
      { src: "screenshots/nova-linx-api/phone-keys.webp", alt: "API keys page on a phone", form: "phone" },
      { src: "screenshots/nova-linx-api/phone-quickstart.webp", alt: "API Quickstart guide on a phone", form: "phone" },
      { src: "screenshots/nova-linx-api/desktop-quickstart.webp", alt: "API Quickstart guide on a computer", form: "desktop" },
      { src: "screenshots/nova-linx-api/desktop-chat.webp", alt: "API Chat documentation on a computer", form: "desktop" },
    ],
    action: { label: "Get API key", href: "https://lumenaiassistant.com/developers", type: "open" },
    featured: false,
    isNew: false,
  },
  {
    id: "nova-code",
    name: "Nova Code",
    category: "Developer",
    blurb: "A browser code editor with live preview for the web and Python.",
    description:
      "Nova Code is a browser IDE from Nova Linx, for everyone, everywhere. Edit HTML, CSS, JavaScript and Python, preview live, run your project, and get help as you go. Works on phones, computers and TV browsers.",
    icon: "icons/apps/nova-code.png",
    screenshots: [
      { src: "screenshots/nova-code/phone-code.webp", alt: "Nova Code editor on a phone", form: "phone" },
      { src: "screenshots/nova-code/phone-preview.webp", alt: "Nova Code live preview on a phone", form: "phone" },
      { src: "screenshots/nova-code/phone-files.webp", alt: "Nova Code files and projects on a phone", form: "phone" },
      { src: "screenshots/nova-code/desktop-code.webp", alt: "Nova Code editor and preview on a computer", form: "desktop" },
    ],
    action: { label: "Open", href: "https://lumenaiassistant.com/novacode", type: "open" },
    android: { kind: "file", label: "Download for Android", href: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/nova-code.apk" },
    desktop: { kind: "file", label: "Download for laptop/PC" },
    featured: false,
    isNew: true,
  },
  {
    id: "animesoul",
    name: "AnimeSoul",
    category: "Entertainment",
    blurb: "Create and chat with anime characters, stories and places.",
    description:
      "AnimeSoul is a place for everyone, everywhere to discover and talk with anime characters, step into stories and locations, and create your own character with a personality and speaking style. Public or private — you choose.",
    icon: "icons/apps/animesoul.png",
    screenshots: [
      { src: "screenshots/animesoul/phone-foryou.webp", alt: "AnimeSoul For You discover page", form: "phone" },
      { src: "screenshots/animesoul/phone-ranking.webp", alt: "AnimeSoul trending ranking", form: "phone" },
      { src: "screenshots/animesoul/phone-stories.webp", alt: "AnimeSoul stories", form: "phone" },
      { src: "screenshots/animesoul/phone-places.webp", alt: "AnimeSoul places you can enter", form: "phone" },
    ],
    action: { label: "Open", href: "https://zylosstrikes.github.io/animesoul", type: "open" },
    android: { kind: "file", label: "Download for Android", href: "https://github.com/Zylosstrikes/pixalpulsestudio/releases/download/downloads/animesoul.apk" },
    desktop: { kind: "file", label: "Download for laptop/PC" },
    featured: false,
    isNew: true,
  },
  {
    id: "lantern-yoru",
    name: "Lantern Yoru",
    category: "Entertainment",
    blurb: "Talk with original characters, on your phone, PC, or TV.",
    description:
      "Lantern Yoru is a character chat for everyone, everywhere. Discover people, make your own, and talk on a phone, a computer, or a television.",
    icon: "icons/apps/lantern-yoru.png",
    screenshots: [
      { src: "screenshots/lantern-yoru/phone-discover.webp", alt: "Lantern Yoru Tonight feed on a phone", form: "phone" },
      { src: "screenshots/lantern-yoru/phone-chat.webp", alt: "A Lantern Yoru chat on a phone", form: "phone" },
      { src: "screenshots/lantern-yoru/desktop-home.webp", alt: "Lantern Yoru on a computer", form: "desktop" },
    ],
    // Hosted free on the studio box and served through the Cloudflare tunnel at yoru.lumenaiassistant.com.
    action: { label: "Open", href: "https://yoru.lumenaiassistant.com", type: "open" },
    android: { kind: "file", label: "Download for Android", href: "https://zylosstrikes.github.io/pixalpulsestudio/downloads/lantern-yoru.apk" },
    desktop: { kind: "web", label: "Open on laptop/PC", href: "https://yoru.lumenaiassistant.com" },
    featured: true,
    isNew: true,
  },
];

const CATEGORIES = ["All", "Assistant", "Android", "Developer", "Entertainment"];
/* 20261227a: platforms each app runs on, used by the platform filter and the "Best for your device" bar. */
const APP_PLATFORMS = {
  "nova-linx": ["web", "android", "desktop"],
  "nova-linx-android": ["android", "desktop"],
  "nova-linx-api": ["web"],
  "nova-code": ["web", "android", "desktop"],
  animesoul: ["web", "android", "desktop"],
  "lantern-yoru": ["web", "android", "desktop"],
};
const PLATFORMS = [
  { id: "all", label: "All platforms" },
  { id: "web", label: "Web" },
  { id: "android", label: "Android" },
  { id: "desktop", label: "Desktop" },
];
const SEEN_KEY = "pps-last-seen-versions";
const ICO_PHONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"></rect><path d="M11 18h2" stroke-linecap="round"></path></svg>`;
const ICO_LAPTOP = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M2 20h20" stroke-linecap="round"></path></svg>`;

const els = {
  search: document.getElementById("search"),
  chips: document.getElementById("chips"),
  grid: document.getElementById("grid"),
  newRow: document.getElementById("new-row"),
  newSection: document.getElementById("new-section"),
  catalog: document.getElementById("catalog"),
  developers: document.getElementById("developers"),
  featured: document.getElementById("featured"),
  hero: document.getElementById("hero"),
  empty: document.getElementById("empty"),
  modal: document.getElementById("modal"),
  sheet: document.getElementById("modal-sheet"),
  lightbox: document.getElementById("lightbox"),
};

let category = "All";
let platform = "all";
let lastFocus = null;
let lbShots = [];
let lbIndex = 0;
let lbStartX = 0;
let VERSIONS = {};

function deviceKind() {
  const ua = navigator.userAgent || "";
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(navigator.platform || "") && navigator.maxTouchPoints > 1)) {
    return "ios";
  }
  return "desktop";
}

function desktopPlatform() {
  const ua = navigator.userAgent || "";
  const p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  const hay = `${p} ${ua}`;
  if (/Win/i.test(hay)) return "win";
  if (/Mac/i.test(hay)) return "mac";
  if (/Linux|X11|CrOS/i.test(hay)) return "lin";
  return "win";
}

function isAppleSilicon() {
  try {
    const ua = navigator.userAgent || "";
    if (/Macintosh/i.test(ua) && /ARM|Apple Silicon/i.test(ua)) return true;
  } catch (_) {}
  return true;
}

function desktopBuilds(app) {
  return (app && DESKTOP_BUILDS[app.id]) || null;
}

function desktopFileUrl(app) {
  const builds = desktopBuilds(app);
  if (!builds) return (app && app.desktop && app.desktop.href) || "";
  const plat = desktopPlatform();
  if (plat === "win") return builds.win;
  if (plat === "lin") return builds.lin;
  if (plat === "mac") return isAppleSilicon() ? builds.macArm : builds.macIntel;
  return builds.win || builds.page || "";
}

function desktopHref(app) {
  if (!app.desktop) return "";
  if (app.desktop.kind === "file") return desktopFileUrl(app);
  return app.desktop.href || "";
}

function cmpVer(a, b) {
  const pa = String(a || "").split(/[^\d]+/).filter(Boolean).map((n) => parseInt(n, 10) || 0);
  const pb = String(b || "").split(/[^\d]+/).filter(Boolean).map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}

function getSeen() {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) || "{}") || {};
  } catch (_) {
    return {};
  }
}

function markSeen(id, version) {
  if (!id || !version) return;
  try {
    const seen = getSeen();
    seen[id] = version;
    localStorage.setItem(SEEN_KEY, JSON.stringify(seen));
  } catch (_) {}
}

function getVersion(app) {
  const rec = VERSIONS[app.id];
  return rec && rec.version ? String(rec.version) : "";
}

function getUpdated(app) {
  const rec = VERSIONS[app.id];
  return rec && rec.updated ? rec.updated : "";
}

function hasUpdate(app) {
  const latest = getVersion(app);
  if (!latest) return false;
  const seen = getSeen()[app.id];
  if (!seen) return false;
  return cmpVer(latest, seen) > 0;
}

function formatUpdated(iso) {
  if (!iso) return "";
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso + "T12:00:00" : iso);
  if (Number.isNaN(d.getTime())) return "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `Updated ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function updateHref(app) {
  const kind = deviceKind();
  if (kind === "android" && app.android && app.android.href) return app.android.href;
  if (app.desktop) {
    const href = desktopHref(app);
    if (href) return href;
  }
  if (app.android && app.android.href) return app.android.href;
  return app.action && app.action.href ? app.action.href : "";
}

function applyUpdate(app) {
  const href = updateHref(app);
  const latest = getVersion(app);
  if (latest) markSeen(app.id, latest);
  render();
  enhanceFeatured();
  if (!els.modal.hidden) openModal(app);
  toast("Opening the latest version");
  if (href) window.open(href, "_blank", "noopener,noreferrer");
}

function actionAttrs(action) {
  if (action.type === "soon" || !action.href) {
    return `class="card-cta is-soon" role="link" aria-disabled="true"`;
  }
  const extra = action.type === "download" ? " download" : "";
  return `class="card-cta${action.type === "download" ? " download" : ""}" href="${action.href}" target="_blank" rel="noopener noreferrer"${extra}`;
}

function btnClass(action, primary) {
  return `btn ${primary ? "btn-primary" : "btn-ghost"}`;
}

function actionButton(action, primary) {
  if (!action) return "";
  if (action.type === "soon" || !action.href) {
    return `<span class="${btnClass(action, primary)} is-soon" role="link" aria-disabled="true">${escapeHtml(action.label)}</span>`;
  }
  const extra = action.type === "download" ? " download" : "";
  return `<a class="${btnClass(action, primary)}" href="${action.href}" target="_blank" rel="noopener noreferrer"${extra}>${escapeHtml(action.label)}</a>`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isBestSlot(app, slot) {
  const dev = bestDeviceSafe();
  if (!dev) return false;
  if (slot === "android") return dev.id === "android" && app.android && app.android.kind === "file";
  if (slot === "desktop") return (dev.id === "windows" || dev.id === "mac" || dev.id === "linux") && app.desktop && app.desktop.kind === "file";
  return false;
}

function bestDeviceSafe() {
  try { return bestDevice(); } catch (_) { return null; }
}

function downloadLink(app, slot, variant) {
  const spec = app[slot];
  if (!spec) return "";
  if (spec.kind === "soon") {
    const soonCls = variant === "btn"
      ? `btn ${slot === "android" ? "btn-android" : "btn-laptop"}`
      : `card-cta ${slot === "android" ? "android" : "laptop"}`;
    const soonIcon = slot === "android" ? ICO_PHONE : ICO_LAPTOP;
    return `<span class="${soonCls} is-soon" role="link" aria-disabled="true">${soonIcon}${escapeHtml(spec.label)}</span>`;
  }
  const href = slot === "desktop" ? desktopHref(app) : spec.href;
  if (!href) return "";
  const isFile = spec.kind === "file";
  const cls = variant === "btn"
    ? `btn ${slot === "android" ? "btn-android" : "btn-laptop"}`
    : `card-cta ${slot === "android" ? "android" : "laptop"}`;
  const icon = slot === "android" ? ICO_PHONE : ICO_LAPTOP;
  const extra = isFile ? " download" : "";
  const best = isBestSlot(app, slot) ? " is-best" : "";
  return `<a class="${cls}${best}" href="${href}" target="_blank" rel="noopener noreferrer"${extra} data-mark-seen="${app.id}">${icon}${escapeHtml(spec.label)}</a>`;
}

function downloadButtons(app, variant) {
  const android = downloadLink(app, "android", variant);
  const desktop = downloadLink(app, "desktop", variant);
  if (!android && !desktop) return "";
  const builds = desktopBuilds(app);
  const macAlt = app.desktop && app.desktop.kind === "file" && desktopPlatform() === "mac" && variant === "btn" && builds
    ? `<a class="alt-link" href="${isAppleSilicon() ? builds.macIntel : builds.macArm}" target="_blank" rel="noopener noreferrer" download data-mark-seen="${app.id}">${isAppleSilicon() ? "Intel Mac version" : "Apple silicon version"}</a>`
    : "";
  return `<div class="download-actions">${android}${desktop}${macAlt}</div>`;
}

function versionMetaHTML(app, { withUpdate } = {}) {
  const version = getVersion(app);
  const updated = formatUpdated(getUpdated(app));
  const showUpdate = withUpdate && hasUpdate(app);
  if (!version && !updated && !showUpdate) return "";
  return `<div class="app-meta">
      ${version ? `<span class="app-version">Version ${escapeHtml(version)}</span>` : ""}
      ${updated ? `<span class="app-updated">${escapeHtml(updated)}</span>` : ""}
      ${showUpdate ? `<button class="btn btn-update" type="button" data-update="${app.id}"><span class="pulse-dot" aria-hidden="true"></span>Update<span class="update-pill">Update available</span></button>` : ""}
    </div>`;
}

function installHint(app) {
  const webOnly = (app.android && app.android.kind !== "file") || (app.desktop && (app.desktop.kind === "pwa" || app.desktop.kind === "web"));
  if (!webOnly) return "";
  if (app.android && app.android.kind === "file") return "";
  return `<p class="install-hint">No Android or laptop installer is published yet. Open it in your browser, then use <strong>Install</strong> or <strong>Add to Home Screen</strong> to keep it like an app.</p>`;
}

function apiMarkup(app, variant) {
  if (!app.showApi) return "";
  const href = app.apiHref || "https://lumenaiassistant.com/developers";
  const label = app.apiLabel || "Get API key";
  const cls = variant === "btn" ? "btn btn-api" : "card-cta api";
  return `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}
/* 20261227a: changelog shown in each app's details modal (newest first), current through Dec 27, 2026. */
const CHANGELOG = {
  "nova-linx": [
    { v: "Web · Dec 27, 2026", items: ["Chat outline: the chat menu lists every question in the open conversation with a preview of the answer, plus totals for questions, answers, words and reading time", "Tap any item to jump to it, or use the filter box to find a question or answer", "Works in any language, on phones and computers, and reads only what is already on your screen"] },
    { v: "Web · Dec 26–27, 2026", items: ["Install app works everywhere: it uses your browser's install prompt, or opens an Install sheet with the Android APK, desktop downloads and step-by-step steps for your phone or computer", "App downloads now come from GitHub Releases, so they download reliably on any network", "Photo Homework Solver: snap or upload a math, science or essay question and get a step-by-step answer in the explanation language you choose", "Hands-free Voice Chat: talk out loud and hear the reply, in the languages your device supports", "Global Study & Exam Mode with timed quizzes, flashcards and a daily study streak, synced to exams worldwide such as JAMB, WAEC, BECE, SAT, GCSE, A-Levels, CBSE and IELTS, or your own custom exam", "Share This Answer cards: turn an answer, quiz score or picture into a card you can download or share", "Links to the Pixal Pulse Studio store, and bug and link fixes"] },
    { v: "Web · Dec 25, 2026", items: ["Cleaner chat bar: removed the purple bar, focus box and highlight in dark and light mode", "Nova Linx Pro payments are working again"] },
    { v: "Android 1.15 · Dec 20, 2026", items: ["Nova Linx Pro follows your signed-in account in the Android app and the desktop app", "Pro refreshes when you come back to the app and resets when you switch accounts"] },
    { v: "Web · Dec 17, 2026", items: ["Prompt templates for study, coding, writing, brainstorming and everyday tasks", "Export a chat as Markdown (.md) or a clean print-ready page you can save as PDF", "Smaller downloads: compressed pages and files, and lighter icons", "Keyboard shortcuts (press ?) and resumable app downloads"] },
    { v: "Web · Dec 5, 2026", items: ["Smarter, playable builds, including 3D block worlds with touch controls", "Preview errors are fixed automatically"] },
    { v: "Web · Dec 4, 2026", items: ["Build mode in the chat: describe an app, game or site and get a live preview"] },
    { v: "1.14 · Nov 29, 2026", items: ["Answers follow your device language and place", "Translator mic and Music maker improvements", "Find a song has its own full-screen page"] }
  ],
  "nova-linx-android": [
    { v: "Android 1.15 · Dec 27, 2026", items: ["The Android app opens the latest Nova Linx, including the new Chat outline for jumping to any question in a conversation"] },
    { v: "Android 1.15 · Dec 26, 2026", items: ["The APK now downloads from GitHub Releases, so the download works reliably on any network", "Same app and signing key, installs over the current version"] },
    { v: "Android 1.15 · Dec 20, 2026", items: ["Nova Linx Pro follows the account you paid with: pay for Pro on the web, sign in with the same account in the app, and Pro unlocks", "Pro refreshes when you come back to the app and resets when you switch accounts"] },
    { v: "1.14 · Dec 17, 2026", items: ["Smaller download: the Android app is now about a quarter of its previous size", "Same features, same signing key, installs over the current version"] },
    { v: "1.14 · Nov 29, 2026", items: ["Follows your device language and place", "Home-screen widgets and the pop-up assistant"] }
  ],
  "nova-linx-api": [
    { v: "Dec 26, 2026", items: ["The API keys site at lumenaiassistant.com/developers is reachable again and linked from the store", "Bug and link fixes across the developer pages"] },
    { v: "Dec 17, 2026", items: ["Developer docs load faster with compressed pages"] }
  ],
  "nova-code": [
    { v: "1.1 · Dec 27, 2026", items: ["Import a project from a .zip file: use the More menu, or drop a .zip onto the editor to open it as a new project"] },
    { v: "1.1 · Dec 26–27, 2026", items: ["Instant Shareable Project Links: share a small HTML, CSS and JavaScript project as a link that opens without a backend", "Share link is easy to find, including in the More menu on phones and very small screens", "Starter Templates bar with one-click templates such as Quiz Game, Online Store, Link-in-Bio and Study Timer", "Featured and remixable gallery: open a shared app, remix it into your own project and share your live web app", "Android, Windows, Linux and Mac downloads now come from GitHub Releases, so they download reliably", "Nova Code is reachable again at lumenaiassistant.com/novacode, with bug and link fixes"] },
    { v: "Dec 25, 2026", items: ["Nova Code links fixed: it opens at lumenaiassistant.com/novacode, and store links no longer point to old addresses"] },
    { v: "Dec 18–20, 2026", items: ["Publish & Share live links: publish a project and send friends a live link", "Friends can open the link and remix the project in Nova Code"] },
    { v: "1.1 · Dec 17, 2026", items: ["Ready-to-run templates: Portfolio, Calculator, Mini Game, Landing Page and Notes App", "Mobile, tablet and desktop preview sizes", "One-click Format for HTML, CSS, JavaScript and JSON", "Find & Replace with Ctrl/Cmd + H"] },
    { v: "Dec 17, 2026", items: ["Editing tools: duplicate files, save shortcuts and a clearer save message"] },
    { v: "1.1 · Dec 4, 2026", items: ["Redesigned as a pro editor, with Continue with Google", "Builds write complete, playable games and fix preview errors"] }
  ],
  "animesoul": [
    { v: "1.2.12 · Dec 27, 2026", items: ["Episode Progress Tracker in My Watchlist: set each title's total episodes to see Ep X / Y with a progress bar and percentage, use +1 / -1, and the title is marked Completed when you reach the total", "Watch stats card: episodes watched, titles completed, share of titles finished and episodes left", "Phones: messages now appear at the top and never cover the controls or the Daily Guess Play button on small screens"] },
    { v: "1.2.11 · Dec 26–27, 2026", items: ["Tier List Maker & Watch-Party: rank anime into S, A, B, C and D tiers by drag-and-drop or tap-to-assign, add your own titles, then download a branded image or share a link friends can remix", "Mobile polish: Top Picks Watch and Watchlist buttons no longer clip on phones, long messages wrap inside the screen, and the Discover search button is no longer cut off", "Daily Guess the Anime Challenge: 5 rounds in 60 seconds, a Practice mode, a challenge streak and a shareable score card", "Android, Windows, Linux and Mac downloads now come from GitHub Releases, so they download reliably"] },
    { v: "Dec 25, 2026", items: ["Daily Watch Streak and your personal Watchlist with Watchlist, Watching and Completed, plus an episode tracker", "New home at zylosstrikes.github.io/animesoul, with rebuilt downloads that open the new address", "AnimeSoul payments are working again"] },
    { v: "1.2.11 · Dec 20, 2026", items: ["New chat stage with glass message bubbles", "Actions and speech are styled differently, and the message box has quick chips"] },
    { v: "Dec 17, 2026", items: ["Share this app from its store card or details page"] }
  ],
  "lantern-yoru": [
    { v: "Dec 27, 2026", items: ["Save story: export a chat or group chat as Markdown or TXT, or copy it", "Pinned Soul Cards are used as story memory in chats, calls and groups"] },
    { v: "Dec 26–27, 2026", items: ["Import character: bring in a character someone shared with you", "Community starter pack of characters to start chatting right away", "Group chat fixes: replies that follow a character line now work and stay in character, and Continue works again", "Layout, contrast and Guest label fixes"] },
    { v: "Dec 25, 2026", items: ["Character sharing: share a custom character with a link so friends anywhere can open, import and chat with it", "Full in-character AI chat replies, voice replies, speech-to-text and picture generation are back", "Live at its new address, yoru.lumenaiassistant.com", "Lantern Yoru Android 1.1 opens the new address (uninstall the older app first)"] },
    { v: "Dec 20, 2026", items: ["New chat stage with glass message bubbles, separate styling for actions and speech, and a floating message box"] },
    { v: "Dec 17, 2026", items: ["Share this app from its store card or details page"] }
  ]
};

function changelogHTML(app) {
  const log = CHANGELOG[app.id] || [];
  const news = app.whatsNew || [];
  if (!log.length && !news.length) return "";
  const first = log[0];
  const latestItems = first ? first.items : news;
  const older = log.slice(1);
  return `<div class="whats-new"><h3>What's new${first ? ` <span class="wn-ver">${escapeHtml(first.v)}</span>` : ""}</h3>
    <ul>${latestItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    ${older.length ? `<details class="changelog"><summary>Changelog</summary>${older.map((e) => `<div class="cl-entry"><div class="cl-ver">${escapeHtml(e.v)}</div><ul>${e.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul></div>`).join("")}${news.length ? `<div class="cl-entry"><div class="cl-ver">Earlier</div><ul>${news.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}</ul></div>` : ""}</details>` : ""}
  </div>`;
}

function cardHTML(app) {
  const badges = [
    hasUpdate(app) ? `<span class="badge update-badge">Update available</span>` : "",
    app.isNew ? `<span class="badge">New</span>` : "",
  ].filter(Boolean).join("");
  const api = apiMarkup(app, "card");
  return `
    <article class="card" role="listitem" tabindex="0" data-id="${app.id}" aria-label="${escapeHtml(app.name)}">
      ${badges ? `<div class="card-badges">${badges}</div>` : ""}
      <img class="icon" src="${app.icon}" alt="" width="68" height="68" loading="lazy" decoding="async">
      <h3>${escapeHtml(app.name)}</h3>
      <div class="cat">${escapeHtml(app.category)}</div>
      <p class="blurb">${escapeHtml(app.blurb)}</p>
      <div class="cta">
        <a ${actionAttrs(app.action)}>${escapeHtml(app.action.label)}</a>
        ${api}
        <button class="btn btn-ghost card-share" type="button" data-share="${app.id}" aria-label="Share ${escapeHtml(app.name)}" title="Share"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg><span>Share</span></button>
      </div>
      ${downloadButtons(app, "card")}
    </article>`;
}

function appPlatforms(app) {
  return APP_PLATFORMS[app.id] || ["web"];
}

function matches(app, q, cat) {
  if (cat && cat !== "All" && app.category !== cat) return false;
  if (platform !== "all" && !appPlatforms(app).includes(platform)) return false;
  if (!q) return true;
  const hay = `${app.name} ${app.category} ${app.blurb} ${app.description}`.toLowerCase();
  return hay.includes(q);
}

function enhanceFeatured() {
  const app = APPS.find((a) => a.id === "nova-linx");
  const meta = document.getElementById("feat-meta");
  const downloads = document.getElementById("feat-downloads");
  const androidBtn = document.getElementById("feat-android");
  const laptopBtn = document.getElementById("feat-laptop");
  if (!app) return;
  if (meta) meta.innerHTML = versionMetaHTML(app, { withUpdate: true });
  if (downloads) {
    const href = desktopFileUrl(app);
    if (laptopBtn) laptopBtn.href = href;
    if (androidBtn) androidBtn.setAttribute("data-mark-seen", app.id);
    if (laptopBtn) laptopBtn.setAttribute("data-mark-seen", app.id);
  }
}

function render() {
  const q = (els.search.value || "").trim().toLowerCase();
  const filtering = Boolean(q) || category !== "All" || platform !== "all";
  const visible = APPS.filter((a) => matches(a, q, category));

  els.hero.hidden = filtering;
  els.newSection.hidden = filtering;
  if (els.developers) els.developers.hidden = filtering;
  els.empty.classList.toggle("visible", visible.length === 0);

  if (!filtering) {
    const fresh = APPS.filter((a) => a.isNew);
    els.newRow.innerHTML = fresh.map((a) => cardHTML(a)).join("");
  }

  els.grid.innerHTML = visible.map((a) => cardHTML(a)).join("");
  document.getElementById("result-count").textContent =
    filtering ? `${visible.length} app${visible.length === 1 ? "" : "s"}` : "All apps";
  enhanceFeatured();
  observeCards();
}

function shotsOf(app) {
  return app.screenshots || [];
}

function openModal(app) {
  lastFocus = document.activeElement;
  const secondary = actionButton(app.secondary, false);
  const apiBtn = apiMarkup(app, "btn");
  const shots = shotsOf(app);
  const news = app.whatsNew || [];
  const whatsNew = changelogHTML(app) || (news.length
    ? `<div class="whats-new"><h3>What's new</h3><ul>${news.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>`
    : "");
  const shareBtns = `<button class="btn btn-ghost" type="button" data-share="${app.id}">Share</button>
      <button class="btn btn-ghost" type="button" data-copy="${app.id}">Copy link</button>`;
  const gallery = shots.map((s, i) => {
    const alt = escapeHtml(s.alt || `${app.name} screenshot ${i + 1}`);
    const form = s.form === "desktop" ? "desktop" : "phone";
    return `<figure class="device ${form}" role="listitem" tabindex="0" data-app="${app.id}" data-index="${i}" aria-label="${alt}">
      <img src="${s.src}" alt="${alt}" loading="lazy">
    </figure>`;
  }).join("");
  els.sheet.innerHTML = `
    <button class="modal-close" type="button" id="modal-close" aria-label="Close">×</button>
    <div class="modal-head">
      <img src="${app.icon}" alt="" width="84" height="84" decoding="async">
      <div>
        <h2 id="modal-title">${escapeHtml(app.name)}</h2>
        <div class="cat">${escapeHtml(app.category)}${app.isNew ? " · New" : ""}</div>
      </div>
    </div>
    ${versionMetaHTML(app, { withUpdate: true })}
    <div class="actions" style="margin-bottom:16px">
      ${actionButton(app.action, true)}
      ${apiBtn}
      ${secondary}
      ${shareBtns}
    </div>
    ${downloadButtons(app, "btn")}
    ${installHint(app)}
    <p class="modal-desc">${escapeHtml(app.description)}</p>
    ${whatsNew}
    ${shots.length ? `<h3 class="shots-title">Screenshots</h3>
    <div class="shots" role="list" aria-label="Screenshots of ${escapeHtml(app.name)}">${gallery}</div>` : ""}
  `;
  els.modal.hidden = false;
  document.body.classList.add("modal-open");
  history.replaceState(null, "", `#app=${app.id}`);
  const closeBtn = document.getElementById("modal-close");
  closeBtn.focus();
}

function closeModal() {
  els.modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (location.hash.startsWith("#app=")) history.replaceState(null, "", location.pathname + location.search);
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
}

function openFromHash() {
  const id = (location.hash.match(/app=([a-z0-9-]+)/i) || [])[1];
  const app = APPS.find((a) => a.id === id);
  if (app) openModal(app);
  else if (!els.modal.hidden) closeModal();
}

function renderLightbox() {
  const s = lbShots[lbIndex];
  if (!s) return;
  const n = lbShots.length;
  const form = s.form === "desktop" ? "desktop" : "phone";
  const alt = escapeHtml(s.alt || "Screenshot");
  const nav = n > 1;
  els.lightbox.innerHTML = `
    <button type="button" class="lb-close" aria-label="Close">×</button>
    ${nav ? '<button type="button" class="lb-nav lb-prev" aria-label="Previous screenshot">‹</button>' : ""}
    <figure class="lb-frame ${form}">
      <img src="${s.src}" alt="${alt}">
      <figcaption>${lbIndex + 1} of ${n}${s.alt ? " · " + escapeHtml(s.alt) : ""}</figcaption>
    </figure>
    ${nav ? '<button type="button" class="lb-nav lb-next" aria-label="Next screenshot">›</button>' : ""}
  `;
}

function openLightbox(app, index) {
  lbShots = shotsOf(app);
  if (!lbShots.length) return;
  lbIndex = Math.max(0, Math.min(index, lbShots.length - 1));
  renderLightbox();
  els.lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  const closeBtn = els.lightbox.querySelector(".lb-close");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  els.lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
}

function moveLightbox(dir) {
  if (!lbShots.length) return;
  lbIndex = (lbIndex + dir + lbShots.length) % lbShots.length;
  renderLightbox();
  const btn = els.lightbox.querySelector(dir > 0 ? ".lb-next" : ".lb-prev");
  if (btn) btn.focus();
}

function focusShot(current, dir) {
  const items = [...(current.parentElement?.querySelectorAll(".device") || [])];
  const i = items.indexOf(current);
  if (i < 0) return;
  const next = items[(i + dir + items.length) % items.length];
  next.focus({ preventScroll: false });
  next.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
}


const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let cardObserver = null;

function observeCards() {
  if (cardObserver) cardObserver.disconnect();
  const nodes = document.querySelectorAll(".card, .reveal");
  if (reduceMotion) {
    nodes.forEach((el) => el.classList.add("in-view"));
    return;
  }
  cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        cardObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  nodes.forEach((el, i) => {
    el.style.setProperty("--stagger", `${(i % 8) * 55}ms`);
    cardObserver.observe(el);
  });
}

function spawnRipple(e, target) {
  if (reduceMotion) return;
  const rect = target.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  const size = Math.max(rect.width, rect.height) * 1.8;
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
  target.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

function onActivateCard(target) {
  const card = target.closest(".card");
  if (!card) return;
  const app = APPS.find((a) => a.id === card.dataset.id);
  if (app && window.novaTrack) window.novaTrack("details-" + app.id);
  if (app) openModal(app);
}

els.chips.innerHTML = CATEGORIES.map(
  (c, i) =>
    `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === "All" ? "true" : "false"}">${c}</button>`
).join("");

els.chips.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  category = btn.dataset.cat;
  els.chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === btn)));
  render();
});

els.search.addEventListener("input", render);

const platformChips = document.getElementById("platform-chips");
if (platformChips) {
  platformChips.innerHTML = PLATFORMS.map(
    (p) => `<button class="chip" type="button" data-platform="${p.id}" aria-pressed="${p.id === "all" ? "true" : "false"}">${p.label}</button>`
  ).join("");
  platformChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    platform = btn.dataset.platform || "all";
    platformChips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === btn)));
    render();
  });
}

/* 20261227a: "Best for your device" quick-install bar. Detects Android, iPhone/iPad, Windows, macOS,
   Linux/ChromeOS or a plain browser, and offers the one right button per app, for everyone, everywhere. */
function bestDevice() {
  const ua = navigator.userAgent || "";
  const kind = deviceKind();
  if (kind === "android") return { id: "android", name: "Android", note: "Android app downloads (APK) that install straight onto your phone or tablet." };
  if (kind === "ios") return { id: "ios", name: "iPhone or iPad", note: "Open each app in your browser. To keep it like an app, tap Share, then Add to Home Screen." };
  if (/CrOS/i.test(ua)) return { id: "chromeos", name: "ChromeOS", note: "Open each app in your browser, or install the Linux version if Linux is turned on." };
  const plat = desktopPlatform();
  if (plat === "mac") return { id: "mac", name: "Mac", note: `Mac downloads for ${isAppleSilicon() ? "Apple silicon" : "Intel Macs"}. The other Mac version is on each app's details page.` };
  if (plat === "lin") return { id: "linux", name: "Linux", note: "Linux AppImage downloads. Make the file executable, then open it." };
  return { id: "windows", name: "Windows", note: "Windows installers (.exe) for your PC." };
}

function bestAction(app, dev) {
  const open = app.action && app.action.href && app.action.type !== "download"
    ? { href: app.action.href, label: app.id === "nova-linx-api" ? "Get API key" : "Open on the web", download: false }
    : null;
  if (dev.id === "android" && app.android && app.android.kind === "file" && app.android.href) {
    return { href: app.android.href, label: "Download for Android", download: true };
  }
  if ((dev.id === "windows" || dev.id === "mac" || dev.id === "linux") && app.desktop && app.desktop.kind === "file") {
    const href = desktopFileUrl(app);
    if (href) return { href, label: `Download for ${dev.name}`, download: true };
  }
  if (open) return open;
  // A download-only listing (Nova Linx for Android): on iPhone/iPad the APK cannot be installed, so open Nova Linx on the web.
  if (dev.id === "ios" && app.id === "nova-linx-android") {
    return { href: "https://lumenaiassistant.com", label: "Open on the web", download: false };
  }
  if (app.android && app.android.kind === "file" && app.android.href) {
    return { href: app.android.href, label: "Download for Android", download: true };
  }
  return null;
}

function renderDevicePick() {
  const box = document.getElementById("device-pick");
  if (!box) return;
  const dev = bestDevice();
  const items = APPS.map((app) => {
    const best = bestAction(app, dev);
    if (!best) return "";
    const secondary = best.download && app.action && app.action.href && app.action.type !== "download"
      ? `<a class="dp-alt" href="${app.action.href}" target="_blank" rel="noopener noreferrer">${app.id === "nova-linx-api" ? "Open" : "Open on the web"}</a>`
      : "";
    return `<li class="dp-item">
      <img src="${app.icon}" alt="" width="40" height="40" loading="lazy" decoding="async">
      <div class="dp-name">${escapeHtml(app.name)}</div>
      <a class="btn btn-primary dp-best" href="${best.href}" target="_blank" rel="noopener noreferrer"${best.download ? " download" : ""} data-mark-seen="${app.id}">${escapeHtml(best.label)}</a>
      ${secondary}
    </li>`;
  }).join("");
  box.innerHTML = `<div class="dp-head">
      <p class="kicker"><i></i> Best for your device</p>
      <h2 id="device-pick-title">You're on ${escapeHtml(dev.name)}</h2>
      <p class="dp-note">${escapeHtml(dev.note)} Downloads come from GitHub Releases.</p>
    </div>
    <ul class="dp-list" role="list">${items}</ul>`;
  box.hidden = false;
}

renderDevicePick();


document.addEventListener("click", (e) => {
  const upd = e.target.closest("[data-update]");
  if (upd) {
    e.preventDefault();
    e.stopPropagation();
    const app = APPS.find((a) => a.id === upd.getAttribute("data-update"));
    if (app) applyUpdate(app);
    return;
  }
  const seenBtn = e.target.closest("[data-mark-seen]");
  if (seenBtn) {
    const app = APPS.find((a) => a.id === seenBtn.getAttribute("data-mark-seen"));
    if (app) {
      const latest = getVersion(app);
      if (latest) markSeen(app.id, latest);
    }
  }
  if (e.target.closest(".lb-prev")) { moveLightbox(-1); return; }
  if (e.target.closest(".lb-next")) { moveLightbox(1); return; }
  if (e.target.closest(".lb-close")) { closeLightbox(); return; }
  if (e.target === els.lightbox) { closeLightbox(); return; }
  const dev = e.target.closest(".shots .device");
  if (dev) {
    const app = APPS.find((a) => a.id === dev.dataset.app);
    if (app) openLightbox(app, Number(dev.dataset.index) || 0);
    return;
  }
  if (e.target.id === "modal-close") closeModal();
  if (e.target.classList.contains("modal-backdrop")) closeModal();
  if (e.target.closest(".card-cta") || e.target.closest(".btn") || e.target.closest(".modal") || e.target.closest(".download-actions") || e.target.closest(".app-meta")) return;
  onActivateCard(e.target);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !e.metaKey && !e.ctrlKey && document.activeElement !== els.search) {
    e.preventDefault();
    els.search.focus();
    els.search.select();
  }
  if (e.key === "Escape") {
    if (!els.lightbox.hidden) { closeLightbox(); return; }
    if (!els.modal.hidden) closeModal();
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card")) {
    e.preventDefault();
    onActivateCard(e.target);
  }
  if (!els.lightbox.hidden) {
    if (e.key === "ArrowLeft") { e.preventDefault(); moveLightbox(-1); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); moveLightbox(1); return; }
  }
  if (e.target.classList.contains("device") && e.target.closest(".shots")) {
    if (e.key === "ArrowLeft") { e.preventDefault(); focusShot(e.target, -1); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); focusShot(e.target, 1); return; }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const app = APPS.find((a) => a.id === e.target.dataset.app);
      if (app) openLightbox(app, Number(e.target.dataset.index) || 0);
    }
  }
});

document.addEventListener("pointerdown", (e) => {
  const btn = e.target.closest(".btn, .card-cta");
  if (btn) spawnRipple(e, btn);
});

els.lightbox.addEventListener("pointerdown", (e) => { lbStartX = e.clientX; });
els.lightbox.addEventListener("pointerup", (e) => {
  if (e.target.closest(".lb-nav") || e.target.closest(".lb-close")) return;
  const dx = e.clientX - lbStartX;
  if (Math.abs(dx) > 50) moveLightbox(dx < 0 ? 1 : -1);
});
window.addEventListener("hashchange", openFromHash);

function toast(msg) {
  let el = document.getElementById("pps-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "pps-toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

function appShareUrl(app) {
  try {
    const url = new URL(location.href);
    url.hash = "app=" + app.id;
    return url.toString();
  } catch (_) {
    return (location.origin || "") + "/#app=" + app.id;
  }
}

function copyAppLink(app) {
  const url = appShareUrl(app);
  const done = () => toast("Link copied");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done).catch(() => {
      window.prompt("Copy this link", url);
    });
  } else {
    window.prompt("Copy this link", url);
  }
}

function shareApp(app) {
  const url = appShareUrl(app);
  const data = {
    title: app.name + " · Pixal Pulse Studio",
    text: app.blurb || app.name,
    url,
  };
  if (navigator.share) {
    navigator.share(data).then(() => toast("Ready to share")).catch((err) => {
      if (err && err.name === "AbortError") return;
      copyAppLink(app);
    });
    return;
  }
  copyAppLink(app);
}

document.addEventListener("click", (e) => {
  const shareBtn = e.target.closest("[data-share]");
  if (shareBtn) {
    if (window.novaTrack) window.novaTrack(shareBtn.classList.contains("card-share") ? "share-card" : "share-details");
    const app = APPS.find((a) => a.id === shareBtn.getAttribute("data-share"));
    if (app) shareApp(app);
    return;
  }
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    const app = APPS.find((a) => a.id === copyBtn.getAttribute("data-copy"));
    if (app) copyAppLink(app);
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

document.getElementById("feat-details")?.addEventListener("click", () => {
  const app = APPS.find((a) => a.id === "nova-linx");
  if (app) openModal(app);
});

async function fetchJson(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error("bad status");
  return r.json();
}

async function fetchLiveVersion(url) {
  try {
    const data = await fetchJson(url);
    const version = data && (data.versionName || data.version);
    if (!version) return null;
    // No extra HEAD request: browsers hide Last-Modified on these cross-site responses, so the date
    // always comes from versions.json. This halves the version requests on every store visit.
    return { version: String(version), updated: "" };
  } catch (_) {
    return null;
  }
}

async function fetchNovaLinxVersion() {
  const endpoints = [
    "https://lumenaiassistant.com/api/config",
    "https://lumenaiassistant.com/app-version.json",
  ];
  for (const url of endpoints) {
    const rec = await fetchLiveVersion(url);
    if (rec && rec.version) return rec;
  }
  return null;
}

function applyVersion(id, rec, fallback) {
  const prev = VERSIONS[id] || {};
  const file = (fallback && fallback[id]) || {};
  const next = { ...prev, ...file };
  if (rec && rec.version) next.version = rec.version;
  if (rec && rec.updated) next.updated = rec.updated;
  else if (!next.updated && file.updated) next.updated = file.updated;
  VERSIONS[id] = next;
}

async function loadVersions() {
  // Live product versions first; versions.json fills in anything the live fetch misses.
  let file = {};
  const fileP = fetchJson("./versions.json").then((data) => {
    file = data && typeof data === "object" ? data : {};
  }).catch(() => {});
  const [nl, nc, asv] = await Promise.all([
    fetchNovaLinxVersion(),
    fetchLiveVersion("https://lumenaiassistant.com/novacode/version.json"),
    fetchLiveVersion("https://zylosstrikes.github.io/animesoul/version.json"),
    fileP,
  ]);
  applyVersion("nova-linx", nl, file);
  applyVersion("nova-linx-android", nl, file);
  applyVersion("nova-linx-api", nl, file);
  applyVersion("nova-code", nc, file);
  // AnimeSoul version comes live from its version.json (CORS allowed); versions.json is the fallback.
  applyVersion("animesoul", asv, file);
  applyVersion("lantern-yoru", null, file);
  render();
  if (!els.modal.hidden) {
    const id = (location.hash.match(/app=([a-z0-9-]+)/i) || [])[1];
    const app = APPS.find((a) => a.id === id);
    if (app) openModal(app);
  }
}

render();
openFromHash();
loadVersions();

/* 20261217: "Continue with Google" for the store. Sign-in runs through the Nova Linx Google redirect flow
   (the same one Nova Code uses), which returns here with the name, email and picture in the URL hash. */
(function storeAccount() {
  const KEY = "pps-account";
  const btn = document.getElementById("googleBtn");
  const who = document.getElementById("acctWho");
  const chip = document.getElementById("acctChip");
  const menu = document.getElementById("acctMenu");
  if (!btn || !who) return;
  const storeNext = /(^|\.)pixalpulsestudio\.com$/i.test(location.hostname)
    ? (location.hostname.toLowerCase().startsWith("www.") ? "store-www" : "store-com")
    : /(^|\.)github\.io$/i.test(location.hostname) ? "store-gh" : "store";
  btn.href = "https://lumenaiassistant.com/api/auth/google/start?next=" + storeNext;

  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || "null");
      return v && typeof v === "object" && (v.name || v.email) ? v : null;
    } catch (_) { return null; }
  }
  function paint() {
    const a = read();
    btn.hidden = !!a;
    who.hidden = !a;
    if (!a) { closeMenu(); return; }
    const label = a.name || a.email || "Signed in";
    document.getElementById("acctName").textContent = label;
    document.getElementById("acctInitial").textContent = label.trim().charAt(0).toUpperCase();
    chip.setAttribute("aria-label", "Account: " + label);
    const pic = document.getElementById("acctPic");
    if (a.picture && /^https:\/\//.test(a.picture)) {
      pic.onerror = () => { pic.hidden = true; };
      pic.src = a.picture;
      pic.hidden = false;
    } else {
      pic.hidden = true;
      pic.removeAttribute("src");
    }
    document.getElementById("acctEmail").textContent = a.email || label;
  }
  function closeMenu() {
    if (!menu) return;
    menu.hidden = true;
    chip.setAttribute("aria-expanded", "false");
  }
  chip.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    chip.setAttribute("aria-expanded", String(open));
    if (open) document.getElementById("acctSignOut").focus();
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#acctWho")) closeMenu(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && !menu.hidden) { closeMenu(); chip.focus(); }
  });
  document.getElementById("acctSignOut").addEventListener("click", () => {
    try { localStorage.removeItem(KEY); } catch (_) {}
    paint();
    btn.focus();
    toast("Signed out");
  });

  const m = /^#nova-auth(-error)?=(.*)$/.exec(location.hash || "");
  if (m) {
    let val = "";
    try { val = decodeURIComponent(m[2]); } catch (_) {}
    try { history.replaceState(null, "", location.pathname + location.search); } catch (_) {}
    if (m[1]) {
      setTimeout(() => toast(val || "Sign-in didn't finish. Try again."), 300);
    } else {
      try {
        const j = JSON.parse(val);
        if (j && (j.name || j.email)) {
          const pic = typeof j.picture === "string" && /^https:\/\//.test(j.picture) ? j.picture : "";
          localStorage.setItem(KEY, JSON.stringify({ name: String(j.name || "").slice(0, 80), email: String(j.email || "").slice(0, 120), picture: pic }));
          setTimeout(() => toast("Signed in" + (j.name ? " as " + j.name : "")), 300);
        }
      } catch (_) {}
    }
  }
  window.addEventListener("storage", (e) => { if (e.key === KEY) paint(); });
  paint();
})();

/* 20261217: tell visitors when the store is offline (cached pages still work). */
(function offlineNotice() {
  let bar = null;
  function show(on) {
    if (on && !bar) {
      bar = document.createElement("div");
      bar.className = "pps-offline";
      bar.setAttribute("role", "status");
      bar.textContent = "You're offline. Showing saved pages; downloads need a connection.";
      document.body.appendChild(bar);
    } else if (!on && bar) {
      bar.remove();
      bar = null;
    }
  }
  window.addEventListener("offline", () => show(true));
  window.addEventListener("online", () => show(false));
  if (navigator.onLine === false) show(true);
})();

/* 20261217: Escape clears the search box; Enter jumps to the results. */
(function searchKeys() {
  const s = document.getElementById("search");
  if (!s) return;
  s.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && s.value) {
      e.preventDefault();
      e.stopPropagation();
      s.value = "";
      render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      s.blur();
      const c = document.getElementById("catalog");
      if (c) c.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
})();

/* 20261217: keep keyboard focus inside the app details dialog and the screenshot viewer. */
(function focusTrap() {
  function trap(container, e) {
    const f = [...container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    if (els.lightbox && !els.lightbox.hidden) trap(els.lightbox, e);
    else if (els.modal && !els.modal.hidden) trap(els.modal, e);
  });
})();

/* 20261217b: privacy-friendly usage counts. No cookies, no IDs stored, no third parties.
   One page view per tab per page (sent ~2 s after load) and a batched list of feature names sent when the tab is hidden.
   Respects Do Not Track / Global Privacy Control (the visit is counted but not the visitor). */
(function () {
  "use strict";
  var APP = "store", URL_ = "https://lumenaiassistant.com/api/analytics/hit";
  var queue = [], sentAt = 0, sends = 0;
  function canBeacon() { return typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function"; }
  function send(view, force) {
    if (!canBeacon()) return;
    var now = Date.now();
    if (sends >= 30 || (!view && !force && now - sentAt < 3000 && queue.length < 20)) return;
    var feats = queue.splice(0, 20);
    if (!view && !feats.length) return;
    sentAt = now; sends++;
    try {
      navigator.sendBeacon(URL_, new Blob([JSON.stringify({ app: APP, view: !!view, features: feats })], { type: "text/plain" }));
    } catch (_) {}
  }
  function track(name) {
    name = String(name || "").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^[^a-z0-9]+/, "").slice(0, 40);
    if (!name) return;
    if (queue.indexOf(name) === -1) queue.push(name);
    if (queue.length >= 20) send(false);
  }
  window.novaTrack = track;
  function flush() { if (queue.length) send(false, true); }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("pagehide", flush);
  try {
    var key = "nova-a-" + APP + ":" + location.pathname;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      setTimeout(function () { send(true); }, 2000);
    }
  } catch (_) { setTimeout(function () { send(true); }, 2000); }
})();

/* 20261217b: count downloads, opens and sign-ins (names only, batched). */
document.addEventListener("click", (e) => {
  if (!window.novaTrack) return;
  const a = e.target.closest && e.target.closest("a[href]");
  if (!a) return;
  const href = a.getAttribute("href") || "";
  const m = href.match(/\/download\/(?:downloads\/)?([a-z0-9-]+)\.(apk|exe|appimage|zip)/i);
  if (m) { window.novaTrack("download-" + m[1].toLowerCase() + "-" + m[2].toLowerCase()); return; }
  if (/\/api\/auth\/google\/start/.test(href)) { window.novaTrack("sign-in"); return; }
  if (/^https:\/\/lumenaiassistant\.com/.test(href)) window.novaTrack("open-" + (href.indexOf("/novacode") > -1 ? "nova-code" : "nova-linx"));
}, true);
