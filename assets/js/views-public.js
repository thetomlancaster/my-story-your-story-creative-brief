/* Public discovery experience: home, discover, topics, collections, clips, story, search. */
(function(){
const M = MSYS, A = M.App, {$, $$, esc} = A, I = A.icon, t = A.t;

/* ---------- shared pieces ---------- */
const dur = s => A.fmt(s.dur.clip);
const prog = id => { const p = A.state.progress[id]; return p ? `<i class="bar" style="width:${Math.round(p.t / p.d * 100)}%"></i>` : ""; };
A.card = (s, o={}) => {
  const href = o.play ? `#/clips/${s.slug}` : `#/story/${s.slug}`;
  return `<a class="card ${o.cls||""}" href="${href}" data-preview="${A.media(s,"clip")}" aria-label="${esc(s.name)}: ${esc(A.L(s,"headline"))}${o.play ? ". Play clip" : ""}">
    <div class="frame grain"><img src="${A.media(s,"p")}" alt="" loading="${o.eager ? "eager" : "lazy"}" decoding="async"><div class="scrim"></div></div>
    <div class="top"><span class="demo-tag">${esc(M.topics.find(x => x.id === s.topics[0])[A.state.lang === "de" ? "de" : "label"])}</span><span class="demo-tag">${dur(s)}</span></div>
    <span class="play-dot s pd">${I.play}</span>
    <div class="meta"><div class="hl">“${esc(A.L(s,"headline"))}”</div><div class="who"><span class="name">${esc(s.name)}</span><span class="mono-s muted">${esc(s.city)}</span></div></div>
    ${prog(s.slug + ":clip") || prog(s.slug + ":film")}</a>`;
};
const clipTile = s => `<a class="clip" href="#/clips/${s.slug}" data-preview="${A.media(s,"clip")}" data-from="1" aria-label="Play clip: ${esc(s.name)}, ${esc(A.L(s,"headline"))}">
  <div class="frame grain"><img src="${A.media(s,"p")}" alt="" loading="lazy" decoding="async"><div class="scrim"></div></div>
  <span class="demo-tag dur">${dur(s)}</span>
  <div class="meta"><span class="play-dot s">${I.play}</span><div class="hl">“${esc(A.L(s,"headline"))}”</div><div class="mono-s" style="margin-top:6px;opacity:.75">${esc(s.name)}</div></div></a>`;
const rail = (id, title, sub, items, cls="", more="") => `<section class="section" aria-labelledby="${id}" style="padding-block:40px">
  <div class="rail-head"><div><h2 id="${id}" class="d3">${title}</h2>${sub ? `<div class="sub">${sub}</div>` : ""}</div>
  <div class="row">${more ? `<a class="link" style="font-size:14px" href="${more}">${t("seeAll")}</a>` : ""}<div class="arrows"><button data-scroll="-1" aria-label="Scroll left">${I.left}</button><button data-scroll="1" aria-label="Scroll right">${I.right}</button></div></div></div>
  <div class="rail ${cls}" tabindex="0" aria-label="${esc(title)}">${items}</div></section>`;
A.bindRails = root => $$("[data-scroll]", root).forEach(b => b.onclick = () => { const r = b.closest("section").querySelector(".rail"); r.scrollBy({left: r.clientWidth * .8 * +b.dataset.scroll, behavior:"smooth"}); });
A.rail = rail;

/* ---------- HOME ---------- */
A.route(/^\/$/, () => {
  const S = A.stories, f = A.story("lea-brunner");
  const side = ["daniel-okafor", "grace-mensah", "elias-wagner", "lucia-mendes"].map(A.story);
  const cw = Object.entries(A.state.progress).sort((a,b) => b[1].at - a[1].at).map(([k]) => A.story(k.split(":")[0])).filter((x,i,a) => x && a.indexOf(x) === i);
  const prompts = A.state.lang === "de" ? M.prompts_de : M.prompts;
  const col = id => M.collections.find(c => c.id === id);
  const colRail = id => { const c = col(id); return rail("c-" + id, A.L(c, "title"), c.sub, A.byCollection(id).map(s => A.card(s)).join(""), "", "#/collection/" + id); };
  return {title:"Real stories of lives transformed by Jesus", html:`
  <h1 class="sr">Stories Beyond Sundays — real stories of lives transformed by Jesus</h1>
  <section class="hero" aria-label="${t("featured")}">
    <article class="feature">
      <div class="frame grain" id="feat"><img src="${A.media(f,"l")}" alt="" fetchpriority="high"><div class="scrim"></div><div class="scrim top"></div></div>
      <div class="meta">
        <div class="eyebrow"><span class="mono">${t("featured")}</span><span class="mono muted">· ${esc(f.city)} · ${esc(f.role)}</span><span class="demo-tag">${t("illustrative")}</span></div>
        <p class="voice mb0">“${esc(A.L(f,"headline"))}”</p>
        <div class="row" style="gap:14px">
          <a class="btn btn-primary" href="#/clips/${f.slug}">${I.play}${A.state.lang==="de" ? "Leas Geschichte ansehen" : "Watch Lea's story"}<span class="mono" style="opacity:.6">${dur(f)}</span></a>
          <a class="btn btn-ghost hide-m" href="#/story/${f.slug}">${t("fullStory")} · ${A.fmt(f.dur.film)}</a>
          <span class="mono muted hide-m">${esc(f.name)}</span></div>
      </div>
    </article>
    <div class="hero-side">${side.map((s, i) => A.card(s, {play:true, eager:true})).join("")}</div>
  </section>
  <div class="hero-foot" aria-label="${t("people")}"><span class="mono">${t("people")}</span>${prompts.map(p => `<a class="prompt" href="#/search?q=${encodeURIComponent(p)}">${esc(p)}</a>`).join("")}</div>

  ${rail("clips", t("shortClips"), t("shortClipsSub"), S.map(clipTile).join(""), "clips", "#/clips")}
  ${cw.length ? rail("cw", t("continueW"), "Saved on this device only.", cw.map(s => A.card(s)).join("")) : ""}
  ${colRail("peace")}
  ${colRail("unexpected")}

  <section class="quote-block light" aria-label="From the stories">
    <p class="mono" style="color:var(--mute)">Kenji Arai · Zürich</p>
    <p class="voice q1 balance mt2" style="max-width:18ch;margin-inline:auto">“Jazz taught me to improvise. Jesus taught me to listen.”</p>
    <a class="btn btn-primary mt3" href="#/story/kenji-arai">${I.play}Watch Kenji's story</a>
  </section>

  ${colRail("starting-again")}
  ${colRail("hope-after-loss")}

  <section class="section wrap" aria-labelledby="zh">
    <div class="rail-head" style="padding:0"><div><p class="mono muted mb0">Where it begins</p><h2 id="zh" class="d2 mt1">${t("fromZurich")}</h2></div><a class="link" href="#/collection/zurich" style="font-size:14px">${t("seeAll")}</a></div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));margin-top:24px">${A.byCollection("zurich").slice(0,3).map(s => `
      <a class="card" href="#/story/${s.slug}" data-preview="${A.media(s,"film")}" data-from="20"><div class="frame grain" style="aspect-ratio:16/10"><img src="${A.media(s,"l")}" alt="" loading="lazy"><div class="scrim"></div></div>
      <div class="meta"><div class="mono-s" style="opacity:.8">${esc(s.city)} · ${esc(s.role)}</div><div class="hl" style="font-size:clamp(22px,2vw,30px)">“${esc(A.L(s,"headline"))}”</div><div class="name">${esc(s.name)}</div></div></a>`).join("")}</div>
  </section>

  ${colRail("forgiveness")}

  <section class="section wrap" aria-labelledby="tp">
    <div class="max"><p class="mono muted">${t("topics")}</p><h2 id="tp" class="d2 mt1 mb4">What are you carrying?</h2>
    <ul class="index-list">${M.topics.slice(0, 8).map((x, i) => `<li><a href="#/discover?topic=${x.id}"><span class="n">${String(i+1).padStart(2,"0")}</span><span class="t">${A.state.lang==="de" ? x.de : x.label}</span><span class="c">${A.byTopic(x.id).length} ${t("stories")}</span></a></li>`).join("")}</ul>
    <a class="btn btn-ghost mt3" href="#/topics">${t("allTopics")}</a></div>
  </section>

  ${colRail("world")}

  <section class="closing" aria-labelledby="cl">
    <div class="mosaic" aria-hidden="true">${S.map(s => `<img src="${A.media(s,"p")}" alt="" loading="lazy">`).join("")}</div>
    <div class="inner"><p class="mono muted">${t("myStory")}</p>
      <h2 id="cl" class="d1 mt2 balance">${t("closingQ")}</h2>
      <p class="lede mt3" style="max-width:40ch;margin-inline:auto">${t("closingP")}</p>
      <div class="row mt4" style="justify-content:center"><a class="btn btn-signal" href="#/jesus">${t("exploreJesus")}${I.arrow}</a><a class="btn btn-ghost" href="#/discover">${t("keepWatching")}</a></div>
      <p class="mt3" style="font-size:14px"><a class="link muted" href="#/share">Has Jesus changed your life? Share your story</a></p></div>
  </section>`,
  mount: root => {
    A.bindRails(root);
    // Featured: muted ambient preview of the film (respects reduced motion / data saver; never with sound)
    const q = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
    if (!q) {
      const fr = $("#feat"), v = document.createElement("video");
      Object.assign(v, {muted:true, loop:true, playsInline:true, autoplay:true, className:"preview"}); v.setAttribute("aria-hidden","true");
      v.src = A.media(f, "film") + "#t=15,60"; fr.insertBefore(v, fr.querySelector(".scrim"));
      v.addEventListener("playing", () => v.classList.add("on")); v.play().catch(()=>{});
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(()=>{}); else v.pause(); }); io.observe(fr);
      A.onDispose(() => io.disconnect());
    }
  }};
});

/* ---------- CLIPS (vertical feed, shareable per clip) ---------- */
A.route(/^\/clips(?:\/([\w-]+))?$/, slug => ({title:"Clips", shell:"bare", html:`<h1 class="sr">Story clips</h1><div id="feedhost"></div>`,
  mount: root => A.openFeed($("#feedhost", root), slug || A.stories[0].slug, {onChange: s => { history.replaceState(null, "", "#/clips/" + s.slug); }, onClose: () => { location.hash = "#/"; }})}));

/* ---------- DISCOVER & SEARCH ---------- */
const FEEL = [["Anxious",["anxiety","peace"]],["Lonely",["loneliness"]],["Grieving",["grief"]],["Stuck",["starting-again","purpose"]],["Guilty",["forgiveness","freedom"]],["Sceptical",["doubt"]],["Hopeful",["hope","faith"]]];
const REG = [["zurich","Zürich"],["switzerland","Rest of Switzerland"],["world","Around the world"]];
const LANGS = ["German","English","French","Italian","Arabic","Spanish"];
const filterUI = (f) => `
  <div class="stack" style="--gap:12px">
    <div class="row" role="group" aria-label="Life experience"><span class="mono muted" style="width:120px">Experience</span>${M.topics.map(x => `<button class="chip" data-f="topic" data-v="${x.id}" aria-pressed="${f.topic===x.id}">${A.state.lang==="de"?x.de:x.label}</button>`).join("")}</div>
    <div class="row" role="group" aria-label="Feeling"><span class="mono muted" style="width:120px">Feeling</span>${FEEL.map(([k]) => `<button class="chip" data-f="feel" data-v="${k}" aria-pressed="${f.feel===k}">${k}</button>`).join("")}</div>
    <div class="row" role="group" aria-label="Place, language and length"><span class="mono muted" style="width:120px">Place</span>${REG.map(([k,l]) => `<button class="chip" data-f="region" data-v="${k}" aria-pressed="${f.region===k}">${l}</button>`).join("")}
      <select class="chip" data-sel="lang" aria-label="Language" style="background:transparent">${["",...LANGS].map(l => `<option value="${l}" ${f.lang===l?"selected":""}>${l || "Any language"}</option>`).join("")}</select>
      <select class="chip" data-sel="len" aria-label="Clip length" style="background:transparent"><option value="">Any length</option><option value="short" ${f.len==="short"?"selected":""}>Clip under 45s</option><option value="long" ${f.len==="long"?"selected":""}>Clip 45s+</option></select>
      <select class="chip" data-sel="sort" aria-label="Sort" style="background:transparent"><option value="">Editor's picks</option><option value="new" ${f.sort==="new"?"selected":""}>Recently added</option></select></div>
  </div>`;
const applyF = (list, f) => {
  let r = list;
  if (f.topic) r = r.filter(s => s.topics.includes(f.topic));
  if (f.feel) { const ts = FEEL.find(x => x[0] === f.feel)[1]; r = r.filter(s => s.topics.some(x => ts.includes(x))); }
  if (f.region) r = r.filter(s => s.region === f.region);
  if (f.lang) r = r.filter(s => s.language.includes(f.lang));
  if (f.len) r = r.filter(s => f.len === "short" ? s.dur.clip < 45 : s.dur.clip >= 45);
  if (f.sort === "new") r = [...r].sort((a,b) => b.added.localeCompare(a.added));
  return r;
};
A.route(/^\/discover$/, () => {
  const f = A.query();
  return {title:t("discover"), nav:"untranslated", html:`
  <section class="wrap section" style="padding-bottom:24px"><div class="max">
    <p class="mono muted">${A.stories.length} ${t("stories")} · English & German</p>
    <h1 class="d1 mt1 mb4">${t("discover")}</h1>
    <div id="filters">${filterUI(f)}</div></div></section>
  <section class="wrap" style="padding-bottom:64px"><div class="max"><p class="mono muted mb2" id="count" aria-live="polite"></p>
    <div class="grid" id="results" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px 12px"></div></div></section>
  ${rail("cols", "Collections", "Curated by our editors.", M.collections.map(c => { const s = A.byCollection(c.id)[0]; return `<a class="card" href="#/collection/${c.id}"><div class="frame grain" style="aspect-ratio:16/10"><img src="${A.media(s,"l")}" alt="" loading="lazy"><div class="scrim"></div></div><div class="meta"><div class="h4">${esc(A.L(c,"title"))}</div><div class="mono-s" style="opacity:.75">${A.byCollection(c.id).length} ${t("stories")}</div></div></a>`; }).join(""), "wide")}`,
  mount: root => {
    A.bindRails(root);
    const draw = () => {
      const q = A.query(), r = applyF(A.stories, q);
      $("#results").innerHTML = r.length ? r.map(s => A.card(s)).join("") : `<div class="notice" style="grid-column:1/-1">${I.info}<span>No stories match all of those filters yet. Try removing one — or <a class="link" href="#/share">share a story</a> that fits.</span></div>`;
      $("#count").textContent = r.length + " " + t("stories");
      A.previews($("#results"));
    };
    const set = (k, v) => { const q = A.query(); if (!v || q[k] === v) delete q[k]; else q[k] = v; A._keepScroll = true; history.replaceState(null, "", "#/discover" + (Object.keys(q).length ? "?" + new URLSearchParams(q) : "")); $("#filters").innerHTML = filterUI(q); bind(); draw(); };
    const bind = () => { $$("[data-f]").forEach(b => b.onclick = () => set(b.dataset.f, b.dataset.v)); $$("[data-sel]").forEach(s => s.onchange = () => set(s.dataset.sel, s.value)); };
    bind(); draw();
  }};
});

A.searchStories = q => {
  const topics = new Set(), words = q.toLowerCase();
  M.lexicon.forEach(([re, ts]) => { if (re.test(q)) ts.forEach(x => topics.add(x)); });
  M.topics.forEach(x => { if (words.includes(x.label.toLowerCase()) || words.includes(x.de.toLowerCase())) topics.add(x.id); });
  const scored = A.stories.map(s => {
    let sc = s.topics.filter(x => topics.has(x)).length * 3;
    const hay = (s.name + " " + s.city + " " + s.country + " " + s.headline + " " + s.dek + " " + s.role).toLowerCase();
    words.split(/\s+/).filter(w => w.length > 3).forEach(w => { if (hay.includes(w)) sc += 2; });
    return [s, sc];
  }).filter(x => x[1] > 0).sort((a,b) => b[1] - a[1]).map(x => x[0]);
  return {topics:[...topics], results:scored, crisis:M.crisisPattern.test(q)};
};
A.route(/^\/search$/, () => {
  const q0 = A.query().q || "";
  const prompts = A.state.lang === "de" ? M.prompts_de : M.prompts;
  return {title:t("search"), html:`
  <section class="wrap section"><div class="max" style="max-width:1100px">
    <h1 class="sr">${t("search")}</h1>
    <form id="sf" role="search" class="mt2"><label for="q" class="mono muted">Search, or just say how you feel</label>
      <div style="display:flex;align-items:center;gap:14px;border-bottom:1px solid var(--line-d);padding:14px 0">${I.search}<input id="q" type="search" autocomplete="off" value="${esc(q0)}" placeholder="${t("searchPh")}" style="flex:1;background:transparent;border:0;font-family:var(--serif);font-size:clamp(28px,4vw,56px);outline:none;min-width:0"></div></form>
    <div class="prompts mt3">${prompts.map(p => `<button class="prompt" data-p="${esc(p)}">${esc(p)}</button>`).join("")}</div>
    <p class="muted mt2" style="font-size:13px">${I.shield.replace('<svg','<svg style="width:14px;height:14px;display:inline;vertical-align:-2px"')} Your searches aren't stored or linked to you. We use them only to find stories in this moment.</p>
    <div id="sr" class="mt4" aria-live="polite"></div></div></section>`,
  mount: root => {
    const inp = $("#q");
    const run = () => {
      const q = inp.value.trim(); history.replaceState(null, "", "#/search" + (q ? "?q=" + encodeURIComponent(q) : ""));
      if (!q) { $("#sr").innerHTML = `<p class="mono muted mb2">Popular right now</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${A.stories.slice(0,8).map(s => A.card(s)).join("")}</div>`; A.previews($("#sr")); return; }
      const r = A.searchStories(q);
      $("#sr").innerHTML = (r.crisis ? `<div class="notice mb3" style="border-color:var(--daybreak)">${I.heart}<div><strong>You don't have to carry this alone.</strong> If you're thinking about ending your life or you're not safe, please talk to someone right now: <strong>143</strong> (Die Dargebotene Hand, 24/7), <strong>147</strong> if you're under 25, or <strong>144</strong> in an emergency. <a class="link" href="#/help">More support</a></div></div>` : "") +
        (r.topics.length ? `<p class="mono muted">Stories about ${r.topics.map(x => M.topics.find(y => y.id === x).label.toLowerCase()).join(" · ")}</p>` : "") +
        (r.results.length ? `<div class="grid mt2" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${r.results.map(s => A.card(s)).join("")}</div>`
          : `<div class="notice">${I.info}<span>We don't have a story for that yet. Try different words, <a class="link" href="#/topics">browse topics</a>, or <a class="link" href="#/respond/talk">talk to a real person</a>.</span></div>`);
      A.previews($("#sr"));
    };
    let tm; inp.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(run, 220); });
    $("#sf").onsubmit = e => { e.preventDefault(); run(); };
    $$("[data-p]").forEach(b => b.onclick = () => { inp.value = b.dataset.p; run(); });
    run(); if (!q0) inp.focus();
  }};
});

/* ---------- TOPICS & COLLECTIONS ---------- */
A.route(/^\/topics$/, () => ({title:t("topics"), html:`
  <section class="wrap section"><div class="max"><p class="mono muted">${M.topics.length} ${t("topics").toLowerCase()}</p><h1 class="d1 mt1 mb4">${t("topics")}</h1>
  <ul class="index-list">${M.topics.map((x, i) => `<li><a href="#/discover?topic=${x.id}"><span class="n">${String(i+1).padStart(2,"0")}</span><span><span class="t">${A.state.lang==="de"?x.de:x.label}</span><span class="serif q4 muted" style="display:block;margin-top:8px">${esc(x.q)}</span></span><span class="c">${A.byTopic(x.id).length} ${t("stories")}</span></a></li>`).join("")}</ul></div></section>
  ${rail("cols", "Collections", "", M.collections.map(c => { const s = A.byCollection(c.id)[0]; return `<a class="card" href="#/collection/${c.id}"><div class="frame grain" style="aspect-ratio:16/10"><img src="${A.media(s,"l")}" alt="" loading="lazy"><div class="scrim"></div></div><div class="meta"><div class="h4">${esc(A.L(c,"title"))}</div><div class="mono-s" style="opacity:.75">${A.byCollection(c.id).length} ${t("stories")}</div></div></a>`; }).join(""), "wide")}`,
  mount: A.bindRails}));

A.route(/^\/collection\/([\w-]+)$/, id => {
  const c = M.collections.find(x => x.id === id) || (A.state.admin?.collections || []).find(x => x.id === id);
  if (!c) return {html:`<section class="wrap section"><h1 class="d2">Collection not found</h1><a class="btn btn-ghost mt3" href="#/discover">Back to Discover</a></section>`};
  const list = c.stories ? c.stories.map(A.story) : A.byCollection(id); const lead = list[0];
  return {title:A.L(c,"title"), html:`
  <section style="position:relative;min-height:62svh;display:grid;align-items:end;overflow:hidden"><div class="frame grain" style="position:absolute;inset:0;border-radius:0"><img src="${A.media(lead,"l")}" alt=""><div class="scrim"></div></div>
    <div class="wrap" style="position:relative;z-index:3;padding-block:56px"><p class="mono">Collection · ${list.length} ${t("stories")}</p><h1 class="d1 mt1 balance" style="max-width:14ch">${esc(A.L(c,"title"))}</h1><p class="lede" style="color:var(--paper);opacity:.8">${esc(c.sub)}</p>
    <a class="btn btn-primary mt2" href="#/clips/${lead.slug}">${I.play}Play all clips</a></div></section>
  <section class="wrap section"><div class="grid max" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px 12px">${list.map(s => A.card(s)).join("")}</div></section>`};
});

/* ---------- STORY PROFILE ---------- */
A.route(/^\/story\/([\w-]+)$/, slug => {
  const s = A.story(slug); if (!s) return {html:`<section class="wrap section"><h1 class="d2">We couldn't find that story.</h1><p class="lede">It may have been withdrawn by the storyteller.</p><a class="btn btn-ghost mt3" href="#/discover">Browse stories</a></section>`};
  const rel = A.related(s).slice(0, 8);
  const ch = [["before","Before"],["encounter","The turn"],["changed","What changed"],["today","Today"]];
  const first = s.name.split(" ")[0].replace("&","");
  return {title:`${s.name}: ${s.headline}`, html:`
  <article style="--story-accent:${s.palette.accent}">
  <header class="s-hero">
    <div class="frame grain"><img src="${A.media(s,"l")}" alt="" fetchpriority="high"><div class="scrim"></div><div class="scrim top"></div></div>
    <div class="meta">
      <div class="row"><span class="mono">${esc(s.name)}</span><span class="mono muted">${esc(s.role)} · ${esc(s.city)}, ${esc(s.country)}</span><span class="demo-tag">${t("illustrative")}</span></div>
      <h1 class="voice">“${esc(A.L(s,"headline"))}”</h1>
      <p class="lede" style="color:var(--paper);opacity:.85;max-width:52ch;margin:0">${esc(A.L(s,"dek"))}</p>
      <div class="row" style="gap:10px">
        <button class="btn btn-primary" data-watch="film">${I.play}${t("watchFilm")} <span class="mono" style="opacity:.6">${A.fmt(s.dur.film)}</span></button>
        <button class="btn btn-ghost" data-watch="clip">${t("watchClip")} <span class="mono" style="opacity:.6">${A.fmt(s.dur.clip)}</span></button>
        <button class="icon-btn" data-save="${s.slug}" aria-pressed="${A.isSaved(s.slug)}" aria-label="${t("save")}" style="border:1px solid var(--line-d)">${I.save}<span class="l sr">${A.isSaved(s.slug) ? t("saved") : t("save")}</span></button>
        <button class="icon-btn" data-sharebtn aria-label="${t("share")}" style="border:1px solid var(--line-d)">${I.share}</button>
      </div></div></header>

  <section class="wrap section" id="watch" aria-label="Watch">
    <div class="max">
      ${s.sensitive ? `<div class="notice mb3">${I.info}<span><strong>Content note.</strong> ${esc(s.sensitive)} If this touches something you're going through, <a class="link" href="#/help">support is available now</a>.</span></div>` : ""}
      <div class="row between mb2"><div class="formats" role="group" aria-label="Film format">
        <button data-fmt="discover" aria-pressed="false">Discover<span>0:20</span></button>
        <button data-fmt="clip" aria-pressed="false">Encounter<span>${A.fmt(s.dur.clip)}</span></button>
        <button data-fmt="film" aria-pressed="true">The Story<span>${A.fmt(s.dur.film)}</span></button></div>
        <span class="mono muted hide-m">Subtitles: English${s.clip_de ? " · Deutsch (clip)" : " · Deutsch in translation"}</span></div>
      <div id="pl" style="display:grid;place-items:center"></div>
    </div></section>

  <section class="light" aria-label="The story, in ${esc(first)}'s words">
    <div class="wrap" style="padding-top:var(--s8)"><div class="max">
      <p class="mono" style="color:var(--mute)">In ${esc(first)}'s words · Edited for length with ${esc(first)}'s approval (demo)</p>
      ${ch.map(([k, l], i) => `<div class="chapter"><div class="label"><span class="mono" style="color:var(--mute)">0${i+1}</span><div class="h4 mt1">${l}</div></div><div class="body">${s.chapters[k].map(p => `<p>${esc(p)}</p>`).join("")}</div></div>
        ${i === 1 ? `<div class="pull"><p class="voice q2" style="color:var(--ink)">“${esc(s.quotes[0])}”</p><p class="mono mt2" style="color:var(--mute)">${esc(s.name)}</p></div>
          <div class="gallery mb4"><figure><div class="frame" style="aspect-ratio:3/2"><img src="${A.media(s,"g1")}" alt="Illustrative environmental frame in ${esc(s.city)} tones" loading="lazy"></div><figcaption>${esc(s.city)} · Documentary still (illustrative)</figcaption></figure>
          <figure><div class="frame" style="aspect-ratio:3/4"><img src="${A.media(s,"p")}" alt="Illustrative backlit portrait silhouette of ${esc(s.name)}" loading="lazy"></div><figcaption>${esc(s.name)} · Portrait (illustrative)</figcaption></figure></div>` : ""}
        ${i === 2 ? `<div class="pull"><p class="voice q2" style="color:var(--ink)">“${esc(s.quotes[1])}”</p></div>` : ""}`).join("")}
    </div></div>
    <div class="wrap" style="padding-block:var(--s7)"><div class="max cols2" style="align-items:start">
      <div><h2 class="h4">Transcript</h2><p class="muted" style="font-size:14px">The Story · English. Select a line to jump to that moment.</p>
        <div class="row mb2"><label class="mono" for="tl" style="color:var(--mute)">Language</label><select id="tl" class="input" style="width:auto;height:36px"><option value="en">English</option><option value="de" disabled>Deutsch — in translation</option><option value="fr" disabled>Français — requested</option></select></div></div>
      <div class="transcript" id="tr">${s.cues.film.map(([a, x]) => `<button data-t="${a}"><span class="tc">${A.fmt(a)}</span><span>${esc(x)}</span></button>`).join("")}</div>
    </div></div>
  </section>

  <section class="brand-moment" aria-labelledby="bm">
    <div class="bg" aria-hidden="true"><img src="${A.media(s,"p")}" alt=""></div>
    <div class="inner">${A.mark("", true).replace("<svg", '<svg style="width:64px;height:24px;margin:0 auto 28px"')}
      <p class="voice q1" id="bm">${t("myStory")}<br><em class="accent">${t("couldIt")}</em></p>
      <p class="lede mt3" style="max-width:44ch;margin-inline:auto">${esc(first)} met Jesus in the middle of real life. You can explore who He is — honestly, at your own pace, with no sign-up.</p>
      <div class="row mt4" style="justify-content:center"><a class="btn btn-signal" href="#/jesus?from=${s.slug}">${t("exploreJesus")}${I.arrow}</a><a class="btn btn-ghost" href="#/respond/talk">Talk to someone</a></div>
      <p class="mt3" style="font-size:14px"><a class="link muted" href="#/story/${rel[0].slug}">Not now — watch another story</a></p></div>
  </section>
  ${rail("rel", t("related"), "", rel.map(r => A.card(r)).join(""))}
  </article>`,
  mount: root => {
    A.bindRails(root);
    let p, fmt = "film";
    const pl = $("#pl");
    const load = (f, auto) => {
      fmt = f; if (p) p.pause();
      $$("[data-fmt]").forEach(b => b.setAttribute("aria-pressed", b.dataset.fmt === f));
      const isFilm = f === "film";
      const src = isFilm ? "film" : "clip";
      p = A.player({src:A.media(s, src), poster:A.media(s, isFilm ? "l" : "p"), kind:isFilm ? "film" : "portrait", id:`${s.slug}:${src}`, title:`${s.name} — ${f}`,
        tracks:A.tracks(s, src), endAt: f === "discover" ? 20 : null, missingLangs: (isFilm || !s.clip_de) ? ["Deutsch"] : [],
        label:`<span class="demo-tag">${f === "discover" ? "Discover · 0:20" : f === "clip" ? "Encounter" : "The Story"}</span>`,
        onEnded: () => { if (f === "discover") A.toast("That's the Discover cut. Keep going with the Encounter clip or the full film."); }});
      p.el.style.width = isFilm ? "100%" : "min(100%, 420px)";
      pl.innerHTML = ""; pl.append(p.el);
      const saved = A.state.progress[`${s.slug}:${src}`];
      if (saved && f !== "discover") { p.seek(saved.t); A.toast(`Resuming at ${A.fmt(saved.t)}`); }
      if (auto) p.play();
      if (isFilm) p.video.addEventListener("timeupdate", () => { const ct = p.video.currentTime; $$("#tr button").forEach((b, i, all) => { const a = +b.dataset.t, n = all[i+1] ? +all[i+1].dataset.t : 1e9; b.classList.toggle("on", ct >= a && ct < n); }); });
    };
    load("film");
    $$("[data-fmt]").forEach(b => b.onclick = () => load(b.dataset.fmt, true));
    $$("[data-watch]").forEach(b => b.onclick = () => { $("#watch").scrollIntoView({behavior:"smooth"}); load(b.dataset.watch, true); });
    $$("#tr button").forEach(b => b.onclick = () => { if (fmt !== "film") load("film"); p.seek(+b.dataset.t); p.play(); $("#watch").scrollIntoView({behavior:"smooth"}); });
    $("[data-save]").onclick = () => A.toggleSave(s.slug);
    $("[data-sharebtn]").onclick = () => A.share(s);
    A.track("story_view", {story:s.slug});
  }};
});
})();
