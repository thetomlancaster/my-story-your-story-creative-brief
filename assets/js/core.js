/* Stories Beyond Sundays — prototype core (no framework, no build step). */
(function(){
const M = window.MSYS;
const App = M.App = {};
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
Object.assign(App, {$, $$, esc});

/* ---------------- state (device-only; nothing leaves the browser) ---------------- */
const KEY = "msys.v1";
const defaults = () => ({lang:"en", capLang:"auto", muted:false, saved:[], progress:{}, analytics:null, events:[],
  journey:{started:false, done:[], reflections:{}, decision:null}, talk:[], church:null, submission:null,
  partner:null, admin:null, responses:{yes:0, first:0, recommit:0, unsure:0, more:0, talk:0}, seenBar:false});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch(e){ S = defaults(); }
App.state = S;
App.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
App.reset = () => { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); };

/* ---------------- i18n ---------------- */
App.t = k => (M.i18n[S.lang] && M.i18n[S.lang][k]) || M.i18n.en[k] || k;
App.L = (o, f) => (S.lang === "de" && o[f + "_de"]) ? o[f + "_de"] : o[f];
App.setLang = l => { S.lang = l; App.save(); document.documentElement.lang = l; App.render(); };

/* ---------------- data helpers ---------------- */
App.stories = M.stories;
App.story = slug => M.stories.find(s => s.slug === slug);
App.fmt = sec => { sec = Math.max(0, Math.round(sec || 0)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };
App.media = (s, k) => ({p:`media/${s.slug}-p.webp`, l:`media/${s.slug}-l.webp`, g1:`media/${s.slug}-g1.webp`, g2:`media/${s.slug}-g2.webp`,
  clip:`media/${s.slug}-clip.mp4`, film:`media/${s.slug}-film.mp4`})[k];
const vttCache = {};
App.vtt = name => { const t = M.vtt && M.vtt[name]; if (!t) return "media/" + name; return vttCache[name] = vttCache[name] || URL.createObjectURL(new Blob([t], {type:"text/vtt"})); };
App.tracks = (s, fmt) => {
  const t = [{lang:"en", label:"English", src:App.vtt(`${s.slug}-${fmt}.en.vtt`)}];
  if (fmt === "clip" && s.clip_de) t.push({lang:"de", label:"Deutsch", src:App.vtt(`${s.slug}-clip.de.vtt`)});
  return t;
};
App.byCollection = id => M.stories.filter(s => s.collections.includes(id));
App.byTopic = id => M.stories.filter(s => s.topics.includes(id));
App.related = s => M.stories.filter(x => x !== s).map(x => [x, x.topics.filter(t => s.topics.includes(t)).length + (x.region === s.region ? .3 : 0)]).sort((a,b) => b[1]-a[1]).map(x => x[0]);
App.isSaved = slug => S.saved.includes(slug);
App.toggleSave = slug => {
  const i = S.saved.indexOf(slug);
  if (i >= 0) S.saved.splice(i, 1); else S.saved.unshift(slug);
  App.save(); App.toast(i >= 0 ? "Removed from your saved stories" : "Saved on this device. Find it in My Journey.");
  $$(`[data-save="${slug}"]`).forEach(b => { b.setAttribute("aria-pressed", App.isSaved(slug)); const l = b.querySelector(".l"); if (l) l.textContent = App.isSaved(slug) ? App.t("saved") : App.t("save"); });
};

/* ---------------- consent-aware analytics (local demo log only) ---------------- */
App.track = (name, data={}) => {
  if (S.analytics !== true) return;           // nothing is recorded without opt-in
  S.events.push({name, ...data, at: Date.now()});
  if (S.events.length > 400) S.events.splice(0, S.events.length - 400);
  App.save();
};

/* ---------------- icons ---------------- */
const P = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
App.icon = {
  play:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15a.8.8 0 0 0 1.2.7l12-7.5a.8.8 0 0 0 0-1.4l-12-7.5A.8.8 0 0 0 7 4.5Z"/></svg>`,
  pause:`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor"/></svg>`,
  vol:P('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
  mute:P('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="m16 9.5 5 5m0-5-5 5"/>'),
  cc:P('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M10.5 10.3a2.3 2.3 0 1 0 0 3.4M17 10.3a2.3 2.3 0 1 0 0 3.4"/>'),
  gear:P('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 4.4V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1.3Z"/>'),
  fs:P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  back:P('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.5" font-size="7" text-anchor="middle" fill="currentColor" stroke="none" font-family="sans-serif">10</text>'),
  fwd:P('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.5" font-size="7" text-anchor="middle" fill="currentColor" stroke="none" font-family="sans-serif">10</text>'),
  search:P('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
  save:P('<path d="M6 3.5h12v17l-6-4-6 4z"/>'),
  share:P('<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12.5V20h14v-7.5"/>'),
  close:P('<path d="M6 6l12 12M18 6 6 18"/>'),
  left:P('<path d="M15 5l-7 7 7 7"/>'), right:P('<path d="M9 5l7 7-7 7"/>'), up:P('<path d="m5 15 7-7 7 7"/>'), down:P('<path d="m5 9 7 7 7-7"/>'),
  arrow:P('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  user:P('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  home:P('<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>'),
  clips:P('<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/>'),
  compass:P('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
  sun:P('<circle cx="12" cy="14" r="4"/><path d="M3 18h18M12 3.5v3M5 7l2 2M19 7l-2 2"/>'),
  check:P('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  info:P('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
  chat:P('<path d="M4 5.5h16v11H9l-5 4z"/>'),
  church:P('<path d="M12 2.5v4M10 4.5h4M6 21V11l6-4.5 6 4.5v10M3 21h18M10 21v-4a2 2 0 0 1 4 0v4"/>'),
  doc:P('<path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/>'),
  users:P('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6"/>'),
  chart:P('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  upload:P('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>'),
  shield:P('<path d="M12 2.5 4 5.5v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10v-6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  globe:P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  list:P('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
  film:P('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'),
  plus:P('<path d="M12 5v14M5 12h14"/>'),
  heart:P('<path d="M12 20s-7.5-4.5-7.5-10A4.5 4.5 0 0 1 12 7.2 4.5 4.5 0 0 1 19.5 10C19.5 15.5 12 20 12 20Z"/>'),
  bell:P('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
  log:P('<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>'),
  key:P('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>'),
  layers:P('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>')
};

/* The 'turn' symbol: a closing quotation meeting an opening one.
   The end of one story becomes the beginning of another. */
const COMMA = "M6 0a6 6 0 0 1 6 6c0 7.5-4 13.2-10.6 15.7l-1.1-2.1c3.7-2.1 5.9-4.8 6.5-7.8A6 6 0 1 1 6 0Z";
App.mark = (cls="", accent=true) => `<svg class="${cls}" viewBox="0 0 60 22" aria-hidden="true" fill="currentColor">
  <path d="${COMMA}"/><path transform="translate(14.5 0)" d="${COMMA}"/>
  <g ${accent ? 'fill="var(--daybreak)"' : ""}><path transform="translate(31 .3) rotate(180 6 10.85)" d="${COMMA}"/><path transform="translate(45.5 .3) rotate(180 6 10.85)" d="${COMMA}"/></g></svg>`;
App.wordmark = () => `<a class="wordmark" href="#/" aria-label="Stories Beyond Sundays — home">${App.mark()}<span>Stories Beyond Sundays</span></a>`;

/* ---------------- toast / sheet ---------------- */
App.toast = msg => { $$(".toast").forEach(t => t.remove()); const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 3400); };
App.sheet = (html, onMount) => {
  const bg = document.createElement("div"); bg.className = "sheet-bg";
  bg.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  const last = document.activeElement;
  const close = () => { bg.remove(); document.removeEventListener("keydown", key); last && last.focus && last.focus(); };
  const key = e => { if (e.key === "Escape") close(); };
  bg.addEventListener("click", e => { if (e.target === bg || e.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", key); document.body.append(bg);
  const f = bg.querySelector("button, a, input, select, textarea"); f && f.focus();
  onMount && onMount(bg.firstElementChild, close);
  return close;
};
App.confirm = (title, body, yes, fn) => App.sheet(`<h2 class="d3 mt0">${esc(title)}</h2><p style="color:var(--mute)">${esc(body)}</p><div class="row mt3"><button class="btn btn-ink" data-yes>${esc(yes)}</button><button class="btn btn-ghost" data-close>Cancel</button></div>`, (el, close) => { el.querySelector("[data-yes]").onclick = () => { close(); fn(); }; });
App.share = (s, fmt) => {
  const url = location.origin + location.pathname + "#/story/" + s.slug;
  const text = `“${s.headline}” — ${s.name}`;
  App.track("share_open", {story:s.slug});
  App.sheet(`<p class="mono muted mt0">Share</p><h3 class="d3 mt1 mb2">${esc(s.name)}</h3><p class="serif q4" style="color:var(--mute)">“${esc(s.headline)}”</p>
    <div class="field mt3"><label for="shu">Link</label><input id="shu" class="input" readonly value="${esc(url)}"></div>
    <div class="row"><button class="btn btn-ink" data-copy>Copy link</button>${navigator.share ? `<button class="btn btn-ghost" data-native>More options</button>` : ""}
    <a class="btn btn-ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text + " " + url)}">WhatsApp</a>
    <a class="btn btn-ghost" href="mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}">Email</a></div>
    <p class="muted mt3" style="font-size:13px">Shared links open a story page with its own preview image and title (Open Graph). This is a prototype: links point to the demo build.</p>
    <button class="btn btn-ghost w100 mt2" data-close>Done</button>`, (el, close) => {
      el.querySelector("[data-copy]").onclick = async () => { try { await navigator.clipboard.writeText(url); } catch(e){ el.querySelector("#shu").select(); document.execCommand && document.execCommand("copy"); } App.toast("Link copied"); };
      const n = el.querySelector("[data-native]"); if (n) n.onclick = () => navigator.share({title:text, url}).catch(()=>{});
    });
};

/* ---------------- single-playback rule ---------------- */
App.claim = v => { $$("video").forEach(o => { if (o !== v && !o.paused) o.pause(); }); };

/* ---------------- hover previews (muted, one at a time, respects settings) ---------------- */
const quiet = () => matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
let curPrev = null;
App.previews = root => {
  if (!matchMedia("(hover: hover)").matches) return;
  $$("[data-preview]", root).forEach(el => {
    const start = () => {
      if (quiet() || curPrev?.el === el) return;
      stop();
      const fr = el.querySelector(".frame"); if (!fr) return;
      const v = document.createElement("video");
      Object.assign(v, {muted:true, loop:true, playsInline:true, preload:"auto", className:"preview"});
      v.setAttribute("aria-hidden", "true"); v.src = el.dataset.preview + "#t=" + (el.dataset.from || 2);
      fr.insertBefore(v, fr.querySelector(".scrim"));
      v.addEventListener("playing", () => v.classList.add("on"));
      v.play().catch(()=>{});
      curPrev = {el, v};
    };
    const stop = () => { if (curPrev) { curPrev.v.remove(); curPrev = null; } };
    el.addEventListener("mouseenter", () => { el._t = setTimeout(start, 280); });
    el.addEventListener("mouseleave", () => { clearTimeout(el._t); if (curPrev?.el === el) stop(); });
  });
};
App.stopPreviews = () => { if (curPrev) { curPrev.v.remove(); curPrev = null; } };

/* ---------------- the video player ---------------- */
App.player = (o) => {
  const I = App.icon;
  const el = document.createElement("div");
  el.className = `player ${o.kind || "film"}`; el.tabIndex = 0;
  el.setAttribute("role", "region"); el.setAttribute("aria-label", `Video player: ${o.title || ""}. Press K or space to play, arrows to seek, C for captions, F for full screen.`);
  const id = o.id;
  el.innerHTML = `<video playsinline preload="${o.preload || "metadata"}" ${o.poster ? `poster="${o.poster}"` : ""} crossorigin="anonymous">
      ${(o.tracks||[]).map(t => `<track kind="subtitles" srclang="${t.lang}" label="${t.label}" src="${t.src}">`).join("")}</video>
    ${o.label ? `<div class="label-top">${o.label}</div>` : ""}
    <div class="cap" aria-hidden="true"><span hidden></span></div>
    <button class="big" aria-label="Play">${I.play}</button>
    <div class="menu" role="menu" aria-label="Playback settings"></div>
    <div class="ctl">
      <div class="scrub" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="tr"><div class="bf"></div><div class="pg"></div><div class="kn"></div></div></div>
      <div class="bar2">
        <button data-a="play" aria-label="Play">${I.play}</button>
        <button data-a="back" class="hide-s" aria-label="Back 10 seconds">${I.back}</button>
        <button data-a="fwd" class="hide-s" aria-label="Forward 10 seconds">${I.fwd}</button>
        <button data-a="mute" aria-label="Mute">${I.vol}</button>
        <input class="vol" type="range" min="0" max="1" step="0.05" value="1" aria-label="Volume">
        <span class="time">0:00 / 0:00</span><span class="sp"></span>
        <button data-a="cc" aria-label="Subtitles" aria-pressed="true">${I.cc}</button>
        <button data-a="set" aria-label="Settings" aria-haspopup="true">${I.gear}</button>
        <button data-a="fs" aria-label="Full screen">${I.fs}</button>
      </div></div>`;
  const v = el.querySelector("video"), cap = el.querySelector(".cap span"), big = el.querySelector(".big"), menu = el.querySelector(".menu");
  const pg = el.querySelector(".pg"), bf = el.querySelector(".bf"), kn = el.querySelector(".kn"), sc = el.querySelector(".scrub"), time = el.querySelector(".time");
  const btn = a => el.querySelector(`[data-a="${a}"]`);
  let srcSet = false, capOn = true, capLang = S.capLang === "auto" ? (S.lang === "de" && (o.tracks||[]).some(t => t.lang === "de") ? "de" : "en") : S.capLang;
  const end = () => o.endAt || v.duration || 0;
  const setSrc = () => { if (!srcSet) { v.src = o.src; srcSet = true; if (o.startAt) v.currentTime = o.startAt; } };
  if (o.preload === "auto" || o.eager) setSrc();
  const applyTracks = () => {
    Array.from(v.textTracks).forEach(tt => { tt.mode = (capOn && tt.language === capLang) ? "hidden" : "disabled"; tt.oncuechange = () => {
      const c = tt.activeCues && tt.activeCues[0]; if (tt.mode === "disabled") return;
      if (c) { cap.textContent = c.text; cap.hidden = false; } else { cap.hidden = true; } }; });
    if (!capOn) cap.hidden = true;
    btn("cc").setAttribute("aria-pressed", capOn);
    btn("cc").style.opacity = capOn ? 1 : .55;
  };
  v.addEventListener("loadedmetadata", applyTracks);
  setTimeout(applyTracks, 0);
  const play = () => { setSrc(); App.claim(v); App.stopPreviews(); const p = v.play(); p && p.catch(() => { v.muted = true; v.play().catch(()=>{}); }); };
  const toggle = () => v.paused ? play() : v.pause();
  const sync = () => {
    const d = end(), t = Math.min(v.currentTime - (o.startAt || 0), d);
    const span = d - (o.startAt || 0) || 1, f = Math.max(0, t) / span;
    pg.style.width = (f * 100) + "%"; kn.style.left = (f * 100) + "%";
    sc.setAttribute("aria-valuenow", Math.round(f * 100)); sc.setAttribute("aria-valuetext", App.fmt(t) + " of " + App.fmt(span));
    time.textContent = `${App.fmt(Math.max(0,t))} / ${App.fmt(span)}`;
    if (v.buffered.length) bf.style.width = (v.buffered.end(v.buffered.length - 1) / (v.duration || 1) * 100) + "%";
  };
  let quart = 0, lastSave = 0;
  v.addEventListener("timeupdate", () => {
    sync();
    if (o.endAt && v.currentTime >= o.endAt) { v.pause(); v.dispatchEvent(new Event("ended")); }
    const d = end(); if (!d) return;
    const f = v.currentTime / d;
    while (quart < 4 && f >= [0.25, .5, .75, .95][quart]) { App.track("video_progress", {id, q:[25,50,75,100][quart]}); quart++; }
    if (id && Date.now() - lastSave > 4000 && !o.endAt) { lastSave = Date.now(); if (f > .03 && f < .95) S.progress[id] = {t:v.currentTime, d, at:Date.now()}; else if (f >= .95) delete S.progress[id]; App.save(); }
  });
  v.addEventListener("progress", sync); v.addEventListener("durationchange", sync);
  v.addEventListener("play", () => { el.classList.add("playing"); btn("play").innerHTML = I.pause; btn("play").setAttribute("aria-label","Pause"); if (!v._started) { v._started = 1; App.track("video_start", {id}); setTimeout(App.consentPrompt, 6000); } idle(); });
  v.addEventListener("pause", () => { el.classList.remove("playing", "idle"); btn("play").innerHTML = I.play; btn("play").setAttribute("aria-label","Play"); });
  v.addEventListener("ended", () => { if (id) { delete S.progress[id]; App.save(); } o.onEnded && o.onEnded(); });
  v.addEventListener("volumechange", () => { btn("mute").innerHTML = v.muted || v.volume === 0 ? I.mute : I.vol; btn("mute").setAttribute("aria-label", v.muted ? "Unmute" : "Mute"); el.querySelector(".vol").value = v.muted ? 0 : v.volume; });
  if (o.muted) v.muted = true;
  big.onclick = play;
  v.addEventListener("click", toggle);
  btn("play").onclick = toggle;
  btn("back").onclick = () => { v.currentTime = Math.max(o.startAt || 0, v.currentTime - 10); };
  btn("fwd").onclick = () => { v.currentTime = Math.min(end(), v.currentTime + 10); };
  btn("mute").onclick = () => { v.muted = !v.muted; if (o.onMute) o.onMute(v.muted); };
  el.querySelector(".vol").oninput = e => { v.volume = +e.target.value; v.muted = v.volume === 0; };
  btn("cc").onclick = () => { capOn = !capOn; applyTracks(); };
  btn("fs").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(()=>{}); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); };
  const drawMenu = () => {
    const rates = [.75, 1, 1.25, 1.5, 2];
    menu.innerHTML = `<h4>Subtitles</h4>${(o.tracks||[]).map(t => `<button role="menuitemradio" aria-checked="${capOn && capLang===t.lang}" data-cl="${t.lang}">${t.label}</button>`).join("")}<button role="menuitemradio" aria-checked="${!capOn}" data-cl="off">Off</button>
      ${(o.missingLangs||[]).map(l => `<div class="note">${l} — in translation</div>`).join("")}
      <h4>Speed</h4>${rates.map(r => `<button role="menuitemradio" aria-checked="${v.playbackRate===r}" data-r="${r}">${r === 1 ? "Normal" : r + "×"}</button>`).join("")}
      <h4>Quality</h4><button role="menuitemradio" aria-checked="true">Auto (540p)</button><div class="note">Adaptive streaming (HLS) and higher renditions come with the production video service.</div>`;
  };
  btn("set").onclick = e => { e.stopPropagation(); drawMenu(); menu.classList.toggle("on"); };
  menu.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cl) { if (b.dataset.cl === "off") capOn = false; else { capOn = true; capLang = b.dataset.cl; S.capLang = capLang; App.save(); } applyTracks(); }
    if (b.dataset.r) v.playbackRate = +b.dataset.r;
    drawMenu();
  });
  document.addEventListener("click", e => { if (!el.contains(e.target)) menu.classList.remove("on"); });
  // scrubbing (pointer + keyboard)
  const seekTo = x => { const r = sc.getBoundingClientRect(); const f = Math.min(1, Math.max(0, (x - r.left) / r.width)); setSrc(); v.currentTime = (o.startAt||0) + f * (end() - (o.startAt||0)); sync(); };
  sc.addEventListener("pointerdown", e => { sc.setPointerCapture(e.pointerId); seekTo(e.clientX); const mv = ev => seekTo(ev.clientX); sc.addEventListener("pointermove", mv); sc.addEventListener("pointerup", () => sc.removeEventListener("pointermove", mv), {once:true}); });
  el.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    const k = e.key.toLowerCase(); let h = true;
    if (k === " " || k === "k") toggle();
    else if (k === "arrowleft" || k === "j") v.currentTime = Math.max(0, v.currentTime - (k === "j" ? 10 : 5));
    else if (k === "arrowright" || k === "l") v.currentTime = Math.min(end(), v.currentTime + (k === "l" ? 10 : 5));
    else if (k === "arrowup" && e.target !== sc) v.volume = Math.min(1, v.volume + .1);
    else if (k === "arrowdown" && e.target !== sc) v.volume = Math.max(0, v.volume - .1);
    else if (k === "m") v.muted = !v.muted;
    else if (k === "c") { capOn = !capOn; applyTracks(); }
    else if (k === "f") btn("fs").click();
    else if (k === "home") v.currentTime = o.startAt || 0;
    else h = false;
    if (h) { e.preventDefault(); idle(); }
  });
  let it; const idle = () => { el.classList.remove("idle"); clearTimeout(it); it = setTimeout(() => { if (!v.paused && !el.matches(":focus-within") ) el.classList.add("idle"); }, 2600); };
  el.addEventListener("pointermove", idle); el.addEventListener("focusin", () => el.classList.remove("idle"));
  return {el, video:v, play, pause:() => v.pause(), seek:t => { setSrc(); v.currentTime = t; }, setSrc};
};

/* ---------------- vertical clip feed ---------------- */
App.openFeed = (container, startSlug, opts={}) => {
  const list = opts.list || M.stories;
  const I = App.icon;
  let muted = opts.muted ?? S.muted;
  container.innerHTML = `<div class="viewer" role="dialog" aria-label="Story clips">
    <div class="bgblur"></div>
    <button class="icon-btn close" aria-label="Close clips">${I.close}</button>
    <div class="feed">${list.map((s, i) => `<section class="slide" data-i="${i}" data-slug="${s.slug}" aria-label="${esc(s.name)}"></section>`).join("")}</div>
    <div class="navv"><button data-n="-1" aria-label="Previous clip">${I.up}</button><button data-n="1" aria-label="Next clip">${I.down}</button></div>
    <div class="hint">Scroll or use ↑ ↓</div></div>`;
  const viewer = $(".viewer", container), feed = $(".feed", viewer), slides = $$(".slide", feed), bg = $(".bgblur", viewer);
  const players = {};
  const build = i => {
    if (players[i] || i < 0 || i >= list.length) return;
    const s = list[i], sl = slides[i];
    const p = App.player({src:App.media(s, "clip"), poster:App.media(s, "p"), kind:"portrait", id:s.slug + ":clip", title:s.name, tracks:App.tracks(s, "clip"), preload:"metadata",
      muted, onMute:m => { muted = m; S.muted = m; App.save(); }, missingLangs: s.clip_de ? [] : ["Deutsch"],
      label:`<span class="demo-tag">${App.t("illustrative")}</span>`, onEnded:() => { if (opts.autoNext !== false) go(i + 1); }});
    sl.append(p.el);
    sl.insertAdjacentHTML("beforeend", `<div class="info">${s.sensitive ? `<a class="cnote" href="#/help">Content note: ${esc(s.sensitive.replace(/^This story /, "").replace(/\.$/, ""))} · Support</a>` : ""}<div class="mono" style="color:rgba(255,255,255,.75)">${esc(s.name)} · ${esc(s.city)}</div>
      <div class="voice">“${esc(App.L(s, "headline"))}”</div>
      <a class="btn btn-primary btn-s" href="#/story/${s.slug}">${App.t("fullStory")} ${I.arrow}</a></div>
      <div class="actions">
        <button data-save="${s.slug}" aria-pressed="${App.isSaved(s.slug)}"><span class="ic">${I.save}</span><span class="l">${App.isSaved(s.slug) ? App.t("saved") : App.t("save")}</span></button>
        <button data-share><span class="ic">${I.share}</span>${App.t("share")}</button>
        <a href="#/discover?topic=${s.topics[0]}"><span class="ic">${I.layers}</span>Related</a>
        <a href="#/jesus"><span class="ic">${I.sun}</span>Jesus</a></div>`);
    sl.querySelector("[data-save]").onclick = () => App.toggleSave(s.slug);
    sl.querySelector("[data-share]").onclick = () => App.share(s);
    players[i] = p;
  };
  let cur = -1;
  const activate = i => {
    if (i === cur) return; cur = i;
    [i - 1, i, i + 1].forEach(build);
    Object.entries(players).forEach(([k, p]) => { if (+k !== i) p.pause(); });
    const s = list[i]; bg.style.backgroundImage = `url(${App.media(s, "p")})`;
    const p = players[i]; p.video.muted = muted; p.play();
    if (opts.onChange) opts.onChange(s);
  };
  const go = i => { if (i >= 0 && i < slides.length) slides[i].scrollIntoView({behavior: quiet() ? "auto" : "smooth"}); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .6) activate(+e.target.dataset.i); }), {root:feed, threshold:[.6]});
  slides.forEach(s => io.observe(s));
  const start = Math.max(0, list.findIndex(s => s.slug === startSlug));
  build(start); feed.scrollTop = slides[start].offsetTop; setTimeout(() => activate(start), 60);
  $$(".navv button", viewer).forEach(b => b.onclick = () => go(cur + +b.dataset.n));
  const key = e => { if (e.target.closest(".player") && !["ArrowUp","ArrowDown","Escape"].includes(e.key)) return;
    if (e.key === "ArrowDown") { e.preventDefault(); go(cur + 1); } if (e.key === "ArrowUp") { e.preventDefault(); go(cur - 1); } if (e.key === "Escape") close(); };
  document.addEventListener("keydown", key);
  const close = () => { document.removeEventListener("keydown", key); io.disconnect(); Object.values(players).forEach(p => p.pause()); opts.onClose ? opts.onClose() : history.length > 1 ? history.back() : (location.hash = "#/"); };
  $(".close", viewer).onclick = close;
  App._disposeFeed = () => { document.removeEventListener("keydown", key); io.disconnect(); };
  return {close};
};

/* ---------------- router ---------------- */
const routes = [];
App.route = (re, view) => routes.push({re, view});
App.go = h => { location.hash = h; };
App.query = () => Object.fromEntries(new URLSearchParams((location.hash.split("?")[1] || "")));
let disposers = [];
App.onDispose = fn => disposers.push(fn);
App.render = () => {
  const hash = location.hash.replace(/^#/, "") || "/";
  const path = hash.split("?")[0];
  disposers.forEach(f => { try { f(); } catch(e){} }); disposers = [];
  App._disposeFeed && App._disposeFeed(); App._disposeFeed = null;
  App.stopPreviews(); $$("video").forEach(v => v.pause()); $$(".sheet-bg").forEach(x => x.remove());
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) {
      const out = r.view(...m.slice(1).map(decodeURIComponent));
      const shell = out.shell || "public";
      $("#app").innerHTML = App.shell(shell, out.html, out.nav, out.lightNav);
      document.title = (out.title ? out.title + " — " : "") + "Stories Beyond Sundays";
      if (shell === "public") App.bindChrome();
      out.mount && out.mount($("#app"));
      App.previews($("#app"));
      if (!App._keepScroll) window.scrollTo(0, 0); App._keepScroll = false;
      const h1 = $("#app h1"); if (h1 && App._navigated) { h1.setAttribute("tabindex", "-1"); h1.focus({preventScroll:true}); }
      App._navigated = true;
      App.track("page_view", {path});
      return;
    }
  }
  location.hash = "#/";
};
window.addEventListener("hashchange", App.render);

/* ---------------- chrome ---------------- */
App.protobar = () => `<div class="protobar" role="note"><b>Prototype</b><span class="hide-m">All stories, people, churches and figures are fictional demonstrations</span><span class="show-m">Fictional demo stories</span><a href="#/about">About this prototype</a></div>`;
App.shell = (shell, html, nav, lightNav) => {
  if (shell === "bare") return App.protobar() + html;
  if (shell !== "public") return App.protobar() + html;
  const I = App.icon, t = App.t;
  const p = (location.hash.replace(/^#/, "") || "/").split("?")[0];
  const cur = h => (h === "/" ? p === "/" : p.startsWith(h)) ? 'aria-current="page"' : "";
  return `${App.protobar()}<a class="skip" href="#main" onclick="event.preventDefault();document.getElementById('main').focus()">Skip to content</a>
  <header class="nav ${lightNav ? "light-nav" : ""}">${App.wordmark()}
    <nav class="nav-links" aria-label="Main"><a href="#/discover" ${cur("/discover")}>${t("discover")}</a><a href="#/clips" ${cur("/clips")}>${t("clips")}</a><a href="#/topics" ${cur("/topics")}>${t("topics")}</a><a href="#/jesus" ${cur("/jesus")}>${t("jesus")}</a></nav>
    <div class="nav-right">
      <a class="icon-btn" href="#/search" aria-label="${t("search")}">${I.search}</a>
      <div class="lang hide-m" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${S.lang==="en"}">EN</button><button data-lang="de" aria-pressed="${S.lang==="de"}">DE</button></div>
      <a class="btn btn-ghost btn-s hide-m" href="#/journey">${t("journey")}</a>
      <a class="icon-btn show-m" href="#/journey" aria-label="${t("journey")}">${I.user}</a>
    </div></header>
  <main id="main" tabindex="-1">${S.lang === "de" && nav === "untranslated" ? `<div class="wrap" style="padding-top:12px"><div class="notice">${I.globe}<span>${t("untranslated")}</span></div></div>` : ""}${html}</main>
  ${App.footer()}
  <nav class="tabbar" aria-label="Main">
    <a href="#/" ${cur("/")}>${I.home}Stories</a><a href="#/clips" ${cur("/clips")}>${I.clips}${t("clips")}</a><a href="#/search" ${cur("/search")}>${I.search}${t("search")}</a><a href="#/jesus" ${cur("/jesus")}>${I.sun}Jesus</a><a href="#/journey" ${cur("/journey")}>${I.user}${S.lang==="de"?"Mein Weg":"Journey"}</a></nav>`;
};
App.footer = () => `<footer class="footer">
  <div>${App.wordmark()}<p class="muted mt2" style="max-width:34ch;font-size:14px">Real stories of lives transformed by Jesus. Launching in Zürich.</p>
    <div class="lang mt2" role="group" aria-label="Language" style="width:max-content"><button data-lang="en" aria-pressed="${S.lang==="en"}">English</button><button data-lang="de" aria-pressed="${S.lang==="de"}">Deutsch</button></div></div>
  <div><h3>Watch</h3><ul><li><a href="#/discover">All stories</a></li><li><a href="#/clips">Clips</a></li><li><a href="#/topics">Topics</a></li><li><a href="#/search">Search</a></li></ul></div>
  <div><h3>Explore</h3><ul><li><a href="#/jesus">Who is Jesus?</a></li><li><a href="#/questions">Common questions</a></li><li><a href="#/journey">Your Story Begins Here</a></li><li><a href="#/churches">Find a church</a></li></ul></div>
  <div><h3>Take part</h3><ul><li><a href="#/share">Share your story</a></li><li><a href="#/partner">For churches</a></li><li><a href="#/invest">Founding partners</a></li><li><a href="#/brand">Brand system</a></li></ul></div>
  <div><h3>Trust</h3><ul><li><a href="#/trust">Privacy & safeguarding</a></li><li><a href="#/help">Need support now?</a></li><li><a href="#/admin">Admin (demo)</a></li><li><a href="#/about">About this prototype</a></li></ul></div>
  <div class="legal"><span>© 2026 Stories Beyond Sundays · Zürich · Prototype build</span><span>“They overcame … by the word of their testimony.” Revelation 12:11</span></div></footer>`;
App.bindChrome = () => { $$("[data-lang]").forEach(b => b.onclick = () => App.setLang(b.dataset.lang)); };

App.consentPrompt = () => {
  if (S.analytics !== null || $(".consent") || $(".viewer") || $(".portal")) return;
  const d = document.createElement("div"); d.className = "consent"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Analytics choice");
  d.innerHTML = `<strong style="font-size:15px">Help us learn which stories help people?</strong><p class="muted mt1 mb2">With your permission we count anonymous plays and page views. No advertising pixels, no profiles, nothing about your beliefs. In this prototype the count stays on your device.</p>
    <div class="row"><button class="btn btn-primary btn-s" data-y>Allow anonymous stats</button><button class="btn btn-ghost btn-s" data-n>No thanks</button></div>`;
  document.body.append(d);
  d.querySelector("[data-y]").onclick = () => { S.analytics = true; App.save(); d.remove(); App.track("consent_granted"); };
  d.querySelector("[data-n]").onclick = () => { S.analytics = false; S.events = []; App.save(); d.remove(); };
};
App.M = M;
})();
