/* 20261226a: "Vote on the Next Feature" box. Votes and suggestions are saved on this device only
   (localStorage), so the store stays fully static on GitHub Pages with no backend. */
(function () {
  "use strict";
  var root = document.getElementById("vote-box");
  if (!root) return;

  var KEY = "pps-feature-votes-v1";
  var ISSUE_BASE = "https://github.com/Zylosstrikes/pixalpulsestudio/issues/new";
  var STORE_URL = "https://zylosstrikes.github.io/pixalpulsestudio/#vote";
  var OPTIONS = [
    { id: "offline-mode", app: "All apps", name: "Offline Mode", text: "Keep chatting, studying and browsing even without internet." },
    { id: "novacode-rooms", app: "Nova Code", name: "Collaborative Nova Code Rooms", text: "Build the same web app together with friends in real time." },
    { id: "animesoul-watch-parties", app: "AnimeSoul", name: "AnimeSoul Watch Parties", text: "Watch anime and chat with friends together, wherever they are." },
    { id: "study-streak-widget", app: "Nova Linx", name: "Mobile Widget for Study Streaks", text: "See your daily study streak right on your phone's home screen." },
    { id: "languages-voices", app: "All apps", name: "More Languages & Voices", text: "More languages and natural voices for chat, study and characters." }
  ];
  var ids = OPTIONS.map(function (o) { return o.id; });

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  function load() {
    var state = { votes: [], suggestions: [] };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (raw && typeof raw === "object") {
        if (Array.isArray(raw.votes)) state.votes = raw.votes.filter(function (v, i, a) { return ids.indexOf(v) !== -1 && a.indexOf(v) === i; });
        if (Array.isArray(raw.suggestions)) state.suggestions = raw.suggestions.filter(function (s) { return typeof s === "string" && s.trim(); }).slice(0, 20);
      }
    } catch (e) { /* private mode or blocked storage: votes just won't persist */ }
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }
  var state = load();

  var list = document.getElementById("vote-options");
  var summary = document.getElementById("vote-summary");
  var status = document.getElementById("vote-status");
  var form = document.getElementById("vote-form");
  var input = document.getElementById("vote-idea");
  var savedList = document.getElementById("vote-saved");
  var issueLink = document.getElementById("vote-issue");
  var shareBtn = document.getElementById("vote-share");
  var copyBtn = document.getElementById("vote-copy");
  var resetBtn = document.getElementById("vote-reset");

  list.innerHTML = OPTIONS.map(function (o) {
    return '<li class="vote-opt" data-vote-id="' + o.id + '">' +
      '<button type="button" class="vote-btn" data-vote="' + o.id + '" aria-pressed="false">' +
        '<span class="vote-check" aria-hidden="true"></span>' +
        '<span class="vote-copy"><span class="vote-app">' + esc(o.app) + '</span>' +
        '<span class="vote-name">' + esc(o.name) + '</span>' +
        '<span class="vote-text">' + esc(o.text) + '</span></span>' +
        '<span class="vote-pct" data-pct>0%</span>' +
      '</button>' +
      '<div class="vote-bar" aria-hidden="true"><span data-bar></span></div>' +
      '<p class="vote-count" data-count>0 votes on this device</p>' +
    '</li>';
  }).join("");

  function say(msg) { if (status) status.textContent = msg; }

  function nameOf(id) {
    for (var i = 0; i < OPTIONS.length; i++) if (OPTIONS[i].id === id) return OPTIONS[i].name;
    return id;
  }

  function paint(animate) {
    var total = state.votes.length;
    var top = 0;
    OPTIONS.forEach(function (o) {
      var li = list.querySelector('[data-vote-id="' + o.id + '"]');
      var mine = state.votes.indexOf(o.id) !== -1 ? 1 : 0;
      var pct = total ? Math.round((mine / total) * 100) : 0;
      if (mine) top = Math.max(top, pct);
      var btn = li.querySelector(".vote-btn");
      btn.setAttribute("aria-pressed", String(!!mine));
      btn.setAttribute("aria-label", (mine ? "Remove your vote for " : "Vote for ") + o.name + ". " + pct + "% of your votes.");
      li.classList.toggle("is-voted", !!mine);
      li.querySelector("[data-pct]").textContent = pct + "%";
      li.querySelector("[data-count]").textContent = mine + (mine === 1 ? " vote" : " votes") + " on this device";
      var bar = li.querySelector("[data-bar]");
      if (!animate) bar.style.transition = "none";
      bar.style.width = pct + "%";
      if (!animate) { void bar.offsetWidth; bar.style.transition = ""; }
    });
    OPTIONS.forEach(function (o) {
      var li = list.querySelector('[data-vote-id="' + o.id + '"]');
      var mine = state.votes.indexOf(o.id) !== -1;
      var pct = total ? Math.round(100 / total) : 0;
      li.classList.toggle("is-leader", mine && total > 0 && pct === top && total > 1);
    });
    if (summary) {
      summary.textContent = total
        ? "You voted for " + total + " feature" + (total === 1 ? "" : "s") + " on this device: " + state.votes.map(nameOf).join(", ") + "."
        : "Tap a feature to vote. You can pick more than one.";
    }
    if (resetBtn) resetBtn.hidden = total === 0 && state.suggestions.length === 0;
    updateIssueLink();
  }

  list.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-vote]");
    if (!btn) return;
    var id = btn.getAttribute("data-vote");
    var i = state.votes.indexOf(id);
    if (i === -1) { state.votes.push(id); say("Voted for " + nameOf(id) + "."); }
    else { state.votes.splice(i, 1); say("Removed your vote for " + nameOf(id) + "."); }
    var ok = save();
    paint(true);
    if (!ok) say("Your vote shows now, but this browser is blocking saved data, so it may reset.");
  });

  function suggestionText() {
    var typed = input ? input.value.trim() : "";
    return typed || state.suggestions[0] || "";
  }

  function feedbackText() {
    var lines = ["Pixal Pulse Studio feature vote", ""];
    lines.push(state.votes.length ? "My votes: " + state.votes.map(nameOf).join(", ") : "My votes: (none yet)");
    var idea = suggestionText();
    if (idea) lines.push("My suggestion: " + idea);
    lines.push("", "Vote too: " + STORE_URL);
    return lines.join("\n");
  }

  function updateIssueLink() {
    if (!issueLink) return;
    var idea = suggestionText();
    var title = idea ? "Feature suggestion: " + idea.slice(0, 80) : "Feature vote" + (state.votes.length ? ": " + state.votes.map(nameOf).join(", ").slice(0, 80) : "");
    issueLink.href = ISSUE_BASE + "?title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(feedbackText()) + "&labels=" + encodeURIComponent("feature-request");
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn) copyBtn.addEventListener("click", function () {
    copyText(feedbackText()).then(function (ok) {
      say(ok ? "Copied your votes and suggestion. Paste them anywhere to share." : "Could not copy. Use Send on GitHub instead.");
    });
  });

  if (shareBtn) {
    if (!navigator.share) shareBtn.hidden = true;
    shareBtn.addEventListener("click", function () {
      navigator.share({ title: "Pixal Pulse Studio feature vote", text: feedbackText(), url: STORE_URL }).then(function () {
        say("Thanks for sharing your vote!");
      }, function () { /* cancelled */ });
    });
  }

  function renderSaved() {
    if (!savedList) return;
    savedList.innerHTML = state.suggestions.map(function (s, i) {
      return '<li><span>' + esc(s) + '</span><button type="button" class="vote-remove" data-remove="' + i + '" aria-label="Remove suggestion: ' + esc(s) + '">Remove</button></li>';
    }).join("");
    savedList.hidden = state.suggestions.length === 0;
  }

  if (savedList) savedList.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-remove]");
    if (!b) return;
    state.suggestions.splice(+b.getAttribute("data-remove"), 1);
    save();
    renderSaved();
    paint(false);
    say("Suggestion removed.");
  });

  if (input) input.addEventListener("input", updateIssueLink);

  if (form) form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var idea = input.value.trim().replace(/\s+/g, " ").slice(0, 280);
    if (!idea) { say("Type your feature idea first."); input.focus(); return; }
    state.suggestions = [idea].concat(state.suggestions.filter(function (s) { return s.toLowerCase() !== idea.toLowerCase(); })).slice(0, 20);
    var ok = save();
    input.value = "";
    renderSaved();
    paint(false);
    say(ok ? "Saved your suggestion on this device. Use Copy or Send on GitHub to share it with the studio." : "Suggestion added, but this browser is blocking saved data. Use Copy or Send on GitHub to keep it.");
  });

  if (resetBtn) resetBtn.addEventListener("click", function () {
    state = { votes: [], suggestions: [] };
    save();
    renderSaved();
    paint(true);
    say("Cleared your votes and suggestions on this device.");
  });

  window.addEventListener("storage", function (ev) {
    if (ev.key === KEY) { state = load(); renderSaved(); paint(true); }
  });

  renderSaved();
  paint(false);
  root.hidden = false;
})();
