/* Gospel, response journeys, discipleship, church directory, share your story, trust pages. */
(function(){
const M = MSYS, A = M.App, {$, $$, esc} = A, I = A.icon, t = A.t, S = A.state;
const lightNav = true;
const simNote = (txt="Prototype: nothing was sent. In the live service this would go to a trained, safeguarded team member.") => `<div class="notice mt3">${I.info}<span>${txt}</span></div>`;

/* ---------- GOSPEL ---------- */
A.route(/^\/jesus$/, () => {
  const g = M.gospel[S.lang === "de" ? "de" : "en"];
  const from = A.story(A.query().from || "") || A.story("daniel-okafor");
  return {title:t("jesus"), lightNav, html:`<div class="light">
  <section style="min-height:calc(100svh - 94px);display:grid;grid-template-columns:1fr 1fr;align-items:stretch" class="g-open">
    <div class="wrap" style="display:flex;flex-direction:column;justify-content:center;padding-block:64px">
      <p class="mono" style="color:var(--mute)">${S.lang==="de" ? "Jesus entdecken · 5 Minuten Lesezeit" : "Explore Jesus · 5 minute read"}</p>
      <h1 class="d1 mt2 balance">${t("respondQ")}</h1>
      <p class="lede mt3" style="color:var(--mute);max-width:36ch">${S.lang==="de" ? "Jede Geschichte hier führt zu derselben Person. Hier ist, was Christen über Jesus glauben — klar, ehrlich und ohne Anmeldung." : "Every story here leads to the same person. Here's what Christians believe about Jesus — clearly, honestly, and without signing up for anything."}</p>
      <div class="row mt4"><a class="btn btn-primary" href="#g01">${S.lang==="de" ? "Weiterlesen" : "Start reading"}${I.down}</a><a class="btn btn-ghost" href="#respond">${S.lang==="de" ? "Direkt zur Antwort" : "Skip to respond"}</a></div>
    </div>
    <div class="frame grain hide-m" style="border-radius:0"><img src="${A.media(from,"p")}" alt=""><div class="scrim"></div>
      <div class="meta" style="position:absolute;bottom:0;padding:32px;z-index:3;color:var(--paper)"><p class="voice q3 mb0">“${esc(from.quotes[0])}”</p><p class="mono mt2">${esc(from.name)}</p></div></div>
  </section>
  ${g.map(x => `<section class="g-sec" id="g${x.n}"><div class="inner"><div class="num">${x.n} / 05</div><div>
    <h2 class="d2 mt0">${esc(x.h)}</h2>${x.p.map(p => `<p>${esc(p)}</p>`).join("")}
    <blockquote class="scripture"><p class="voice">${esc(x.v)}</p><cite class="mono" style="color:var(--mute)">${esc(x.r)}</cite></blockquote></div></div></section>`).join("")}
  </div>
  <section class="section wrap" id="respond" aria-labelledby="rq" style="padding-block:120px">
    <div class="max">${A.mark().replace("<svg",'<svg style="width:60px;height:22px;margin-bottom:28px"')}
    <h2 class="d1 balance" id="rq" style="max-width:14ch">${t("respondQ")}</h2>
    <p class="lede mt2 mb4" style="max-width:52ch">${S.lang==="de" ? "Es gibt keine falsche Antwort. Keine Option verlangt ein Konto oder persönliche Daten." : "There's no wrong answer here. None of these options ask for an account or personal details. Choosing to follow Jesus is different from being curious — both are welcome."}</p>
    <div class="respond">
      <a class="yes" href="#/respond/yes"><span class="t">${t("yes")}</span><span class="d">${t("yesD")}</span></a>
      <a href="#/respond/more"><span class="t">${t("more")}</span><span class="d">${t("moreD")}</span></a>
      <a href="#/respond/talk"><span class="t">${t("talk")}</span><span class="d">${t("talkD")}</span></a>
      <a href="#/respond/no"><span class="t">${t("no")}</span><span class="d">${t("noD")}</span></a></div></div>
  </section>
  <style>@media(max-width:820px){.g-open{grid-template-columns:1fr!important}}</style>`,
  mount:()=>A.track("gospel_view")};
});

/* ---------- YES JOURNEY ---------- */
A.route(/^\/respond\/yes$/, () => ({title:"Your story begins here", lightNav, html:`<div class="light" style="min-height:100svh">
  <section class="wrap" style="padding-block:72px 40px"><div class="narrow">
    <p class="mono" style="color:var(--mute)">Step <span id="sn">1</span> of 5</p><div class="steps" aria-hidden="true">${"<i></i>".repeat(5)}</div>
    <div id="step"></div></div></section></div>`,
  mount: () => {
    const host = $("#step"); let n = 1;
    const steps = {
      1: () => `<h1 class="d2">This is a real beginning.</h1><p class="lede mt2" style="color:var(--mute)">Deciding to follow Jesus is the most important decision a person can make — and it's also a first step, not a finish line. You don't need to have it all worked out.</p>
        <fieldset class="mt4" style="border:0;padding:0;margin:0"><legend class="label mb2">Which is closest to you? <span style="color:var(--mute);font-weight:400">(helps us point you to the right next step)</span></legend>
        <div class="grid">${[["first","This is the first time I've decided to follow Jesus.",""],["recommit","I'm coming back to Jesus after time away.",""],["unsure","I'm not sure yet, but I want to take a step.","That's okay. We'll show you the next step without assuming anything."]].map(([k,tx,d]) => `<button class="opt" data-k="${k}" aria-pressed="false"><span><span class="t">${tx}</span>${d ? `<span class="d">${d}</span>` : ""}</span></button>`).join("")}</div></fieldset>
        <div class="row mt4"><button class="btn btn-primary" data-next disabled>Continue${I.arrow}</button></div>`,
      2: () => `<h2 class="d2">What following Jesus means</h2><div class="grid mt3" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
        ${[["You're forgiven","Not because you earned it, but because Jesus gave Himself for you. Completely.","Ephesians 1:7"],["You're starting a new life","God's Spirit begins to change you from the inside — slowly and really.","2 Corinthians 5:17"],["You're not alone","Jesus promised to be with you, and He gives you a family: the church.","Matthew 28:20"]].map(([h,p,r]) => `<div class="panel"><div class="h4">${h}</div><p class="mt1" style="color:var(--mute);font-size:15px">${p}</p><p class="mono" style="color:var(--mute)">${r}</p></div>`).join("")}</div>
        <p class="mt3" style="color:var(--mute)">It won't make every difficulty disappear — the stories on this platform are honest about that. But you won't face them alone.</p>
        <div class="row mt3"><button class="btn btn-primary" data-next>Continue${I.arrow}</button></div>`,
      3: () => `<h2 class="d2">Would you like to pray?</h2><p class="lede mt2" style="color:var(--mute)">Prayer is simply talking to God. There are no magic words — but if it helps, you can pray this, in your own voice.</p>
        <blockquote class="scripture" style="--story-accent:var(--daybreak)"><p class="voice q3">${esc(S.lang==="de" ? M.prayer_de : M.prayer)}</p></blockquote>
        <div class="row mt3"><button class="btn btn-primary" data-next data-prayed>I prayed this</button><button class="btn btn-ghost" data-next>Skip for now</button></div>`,
      4: () => `<h2 class="d2">A short welcome</h2><p class="mt1" style="color:var(--mute)">From the team behind Stories Beyond Sundays. 40 seconds.</p><div id="wv" class="mt3" style="display:grid;place-items:center"></div>
        <div class="row mt3"><button class="btn btn-primary" data-next>Continue${I.arrow}</button></div>`,
      5: () => `<h2 class="d2">Your next steps</h2><p class="lede mt2" style="color:var(--mute)">Start whenever you like. Nothing here requires an account.</p>
        <div class="grid mt3">
          <a class="opt" href="#/journey/1"><span>${I.film.replace("<svg",'<svg style="width:22px;height:22px"')}</span><span><span class="t">Start “Your Story Begins Here”</span><span class="d">Ten short steps for your first weeks. Step 1, “Who is Jesus?”, is ready now. 8 minutes.</span></span></a>
          <a class="opt" href="#/respond/talk?yes=1"><span>${I.chat.replace("<svg",'<svg style="width:22px;height:22px"')}</span><span><span class="t">Talk to a real person</span><span class="d">Someone trained and kind, in your language. We aim to reply within 24 hours.</span></span></a>
          <a class="opt" href="#/churches"><span>${I.church.replace("<svg",'<svg style="width:22px;height:22px"')}</span><span><span class="t">Find a church near you</span><span class="d">You choose. We'll only introduce you if you ask us to.</span></span></a></div>
        <details class="panel mt3"><summary style="cursor:pointer;font-weight:600">Keep your progress across devices (optional)</summary>
          <p class="mt2" style="color:var(--mute);font-size:14px">Your progress is saved on this device already. An account lets you continue on another device. We only ask for what we need.</p>
          <form id="acc"><div class="field"><label for="an">First name</label><input id="an" class="input" autocomplete="given-name" required></div>
          <div class="field"><label for="ae">Email</label><input id="ae" type="email" class="input" autocomplete="email" required></div>
          <div class="field"><label for="al">Preferred language</label><select id="al" class="input"><option>English</option><option>Deutsch</option><option>Français</option><option>Italiano</option></select></div>
          <label class="check"><input type="checkbox" required> I agree that Stories Beyond Sundays stores my name, email and journey progress to run my account. Stored in Switzerland. I can delete it anytime.</label>
          <label class="check"><input type="checkbox"> Send me one short email a week for the first ten weeks. (Optional — you can stop at any time.)</label>
          <button class="btn btn-primary mt1">Create account (simulated)</button></form></details>
        <p class="mt3" style="font-size:14px;color:var(--mute)">Welcome to the family. We're really glad you're here.</p>`
    };
    let choice = null;
    const draw = () => {
      host.innerHTML = steps[n](); $("#sn").textContent = n; $$(".steps i").forEach((i, k) => i.classList.toggle("on", k < n));
      host.querySelector("h1,h2").setAttribute("tabindex","-1"); host.querySelector("h1,h2").focus({preventScroll:true}); window.scrollTo(0,0);
      $$("[data-k]", host).forEach(b => b.onclick = () => { choice = b.dataset.k; $$("[data-k]", host).forEach(x => x.setAttribute("aria-pressed", x === b)); $("[data-next]", host).disabled = false; });
      $$("[data-next]", host).forEach(b => b.onclick = () => {
        if (n === 1) { S.responses.yes++; S.responses[choice]++; S.journey.decision = {type:choice, at:Date.now()}; S.journey.started = true; A.save(); A.track("response_yes", {type:choice}); }
        if (b.dataset.prayed) A.track("prayed");
        n++; draw(); });
      if (n === 4) { const p = A.player({src:"media/welcome-clip.mp4", poster:"media/welcome-p.webp", kind:"portrait", id:"welcome", title:"Welcome", tracks:[{lang:"en",label:"English",src:A.vtt("welcome-clip.en.vtt")},{lang:"de",label:"Deutsch",src:A.vtt("welcome-clip.de.vtt")}], label:`<span class="demo-tag">Illustrative welcome film</span>`}); p.el.style.width = "min(100%,360px)"; $("#wv").append(p.el); }
      const acc = $("#acc", host); if (acc) acc.onsubmit = e => { e.preventDefault(); acc.outerHTML = simNote("Account creation is simulated. Your progress remains on this device only. In production this would create a verified account (email link sign-in, no password)."); };
    };
    draw();
  }}));

/* ---------- KNOW MORE ---------- */
const questionsHTML = () => `<div class="grid" style="gap:0">${M.questions.map((x, i) => `<details class="chapter" style="display:block;padding-block:28px" ${i===0?"open":""}><summary style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px"><span class="d3" style="font-size:clamp(22px,2.2vw,32px)">${esc(x.q)}</span><span class="mono" style="color:var(--mute)">${I.plus.replace("<svg",'<svg style="width:20px;height:20px"')}</span></summary>
  <p class="mt2" style="font-size:18px;line-height:1.6;max-width:46em">${esc(x.a)}</p><div class="row mt2"><span class="mono" style="color:var(--mute)">Stories on this</span>${x.s.map(sl => { const s = A.story(sl); return `<a class="chip" href="#/story/${sl}">${esc(s.name)}</a>`; }).join("")}</div></details>`).join("")}</div>`;
A.route(/^\/respond\/more$/, () => ({title:"Know more", lightNav, html:`<div class="light"><section class="wrap section"><div class="max" style="max-width:1100px">
  <p class="mono" style="color:var(--mute)">${t("more")}</p><h1 class="d1 mt1">Good. Take your time.</h1><p class="lede mt2" style="color:var(--mute);max-width:46ch">Questions are welcome here. These are the ones people ask most — with honest, short answers and stories from people who asked them too.</p>
  <div class="mt4">${questionsHTML()}</div>
  <div class="cols2 mt5">
    <div class="panel"><div class="h4">Read it for yourself</div><p class="mt1" style="color:var(--mute)">Start with the Gospel of Mark — the shortest account of Jesus' life. About 90 minutes in total, or ten minutes a day for a week and a half.</p><a class="btn btn-ghost btn-s" href="#/journey/4">How to read the Bible</a></div>
    <div class="panel"><div class="h4">Get one honest email a week</div><p class="mt1" style="color:var(--mute)">Six emails exploring the big questions. Only if you ask for it. Unsubscribe in one click.</p>
      <form id="ml"><div class="field"><label for="me">Email</label><input id="me" class="input" type="email" required autocomplete="email"></div><label class="check"><input type="checkbox" required> Yes, send me the six-week series. I understand I can stop anytime and that my email isn't used for anything else.</label><button class="btn btn-primary btn-s">Subscribe (simulated)</button></form></div></div>
  <div class="row mt4"><a class="btn btn-primary" href="#/discover">Keep watching stories</a><a class="btn btn-ghost" href="#/respond/talk">Talk to someone</a><a class="btn btn-ghost" href="#/jesus#respond">Back to the invitation</a></div>
  </div></section></div>`,
  mount: () => { S.responses.more++; A.save(); A.track("response_more"); $("#ml").onsubmit = e => { e.preventDefault(); e.target.outerHTML = simNote("Subscription simulated — no email was stored or sent. In production this uses double opt-in confirmation."); }; }}));
A.route(/^\/questions$/, () => ({title:"Common questions", lightNav, html:`<div class="light"><section class="wrap section"><div class="max" style="max-width:1100px"><p class="mono" style="color:var(--mute)">Explore</p><h1 class="d1 mt1 mb4">Common questions</h1>${questionsHTML()}<div class="row mt4"><a class="btn btn-primary" href="#/jesus">Explore who Jesus is</a><a class="btn btn-ghost" href="#/respond/talk">Ask your own question</a></div></div></section></div>`}));

/* ---------- TALK TO SOMEONE ---------- */
A.route(/^\/respond\/talk$/, () => ({title:"Talk to someone", lightNav, html:`<div class="light"><section class="wrap section"><div class="narrow">
  <p class="mono" style="color:var(--mute)">${t("talk")}</p><h1 class="d2 mt1">A real person. No pressure.</h1>
  <p class="lede mt2" style="color:var(--mute)">Tell us how to reach you and someone from our trained team will get in touch — usually within 24 hours. You can stay as anonymous as you like.</p>
  <div class="notice mt3">${I.heart}<span>If you're in danger or thinking about ending your life, please don't wait for us: call <strong>143</strong> (Die Dargebotene Hand, 24/7), <strong>147</strong> if you're under 25, or <strong>144</strong> in an emergency. <a class="link" href="#/help">All support options</a></span></div>
  <form id="tf" class="mt4" novalidate>
    <div class="field"><label for="tn">First name or nickname</label><input id="tn" class="input" required autocomplete="given-name"></div>
    <fieldset class="field" style="border:0;padding:0"><legend class="label">How should we contact you?</legend><div class="row">${["Email","WhatsApp","Phone call"].map((m,i) => `<label class="chip" style="cursor:pointer"><input type="radio" name="cm" value="${m}" ${i===0?"checked":""} style="accent-color:var(--ink)"> ${m}</label>`).join("")}</div></fieldset>
    <div class="field"><label for="tc">Email or phone number</label><input id="tc" class="input" required></div>
    <div class="cols2"><div class="field"><label for="tl">Language</label><select id="tl" class="input"><option>English</option><option ${S.lang==="de"?"selected":""}>Deutsch</option><option>Français</option><option>Italiano</option></select></div>
    <div class="field"><label for="tci">Country / city <span style="color:var(--mute);font-weight:400">(optional)</span></label><input id="tci" class="input" placeholder="e.g. Zürich"></div></div>
    <fieldset class="field" style="border:0;padding:0"><legend class="label">Your age</legend><div class="row"><label class="chip" style="cursor:pointer"><input type="radio" name="age" value="adult" checked style="accent-color:var(--ink)"> 16 or older</label><label class="chip" style="cursor:pointer"><input type="radio" name="age" value="minor" style="accent-color:var(--ink)"> Under 16</label></div></fieldset>
    <div id="minor" class="notice mb2 hide">${I.shield}<span>Thanks for telling us. For under-16s we don't arrange private one-to-one conversations. You can talk to <strong>147</strong> (Pro Juventute) anytime, and if you'd like, a parent or guardian can contact us with you — or we can connect you with a safeguarded youth group at a partner church.</span></div>
    <div class="field"><label for="tm">Anything you'd like us to know? <span style="color:var(--mute);font-weight:400">(optional)</span></label><textarea id="tm" class="input" placeholder="For example: I watched Daniel's story and I have questions about doubt."></textarea><span class="hint">Only share what you're comfortable with. Please don't include health details unless you want to.</span></div>
    <label class="check"><input type="checkbox" id="tk" required> I agree that Stories Beyond Sundays may use these details to contact me about this request. They're stored in Switzerland, seen only by the person helping me, and deleted after 12 months unless we stay in touch.</label>
    <p class="hint" style="font-size:13px;color:var(--mute)">We will never share your details with a church unless you separately ask us to.</p>
    <p id="terr" class="hide" role="alert" style="color:var(--alert);font-size:14px">Please add a name, a way to reach you, and tick the agreement so we can get back to you.</p>
    <button class="btn btn-primary mt2">Send request (simulated)</button></form>
  <div id="tdone" class="hide"></div></div></section></div>`,
  mount: () => {
    $$('[name=age]').forEach(r => r.onchange = () => $("#minor").classList.toggle("hide", $('[name=age]:checked').value !== "minor"));
    $("#tf").onsubmit = e => {
      e.preventDefault();
      if (!$("#tn").value.trim() || !$("#tc").value.trim() || !$("#tk").checked) { $("#terr").classList.remove("hide"); return; }
      const minor = $('[name=age]:checked').value === "minor";
      S.talk.unshift({at:Date.now(), method:$('[name=cm]:checked').value, lang:$("#tl").value, status: minor ? "Youth pathway — guardian/youth worker" : "Simulated — not sent", fromYes: !!A.query().yes});
      S.responses.talk++; A.save(); A.track("talk_request");
      $("#tf").classList.add("hide");
      $("#tdone").classList.remove("hide");
      $("#tdone").innerHTML = `<div class="panel mt3"><div class="h4">Thank you, ${esc($("#tn").value)}.</div><p class="mt1" style="color:var(--mute)">In the live service, a trained volunteer who speaks ${esc($("#tl").value)} would contact you by ${esc($('[name=cm]:checked').value.toLowerCase())}, usually within 24 hours. You'd be able to stop the conversation at any point.</p>
      <ol class="timeline mt3"><li class="done"><span class="dot">${I.check}</span><span><strong>Request received</strong><br><span style="color:var(--mute);font-size:14px">Just now (simulated)</span></span></li><li class="now"><span class="dot"></span><span><strong>Matched with a team member</strong><br><span style="color:var(--mute);font-size:14px">Based on language and availability</span></span></li><li><span class="dot"></span><span><strong>First conversation</strong></span></li></ol></div>
      ${simNote("Prototype: this request was not sent to anyone and no personal data left your device. You can see the simulated request in My Journey.")}
      <div class="row mt3"><a class="btn btn-primary" href="#/journey">Go to My Journey</a><a class="btn btn-ghost" href="#/discover">Keep watching</a></div>`;
      window.scrollTo(0,0);
    };
  }}));

/* ---------- NOT TODAY ---------- */
A.route(/^\/respond\/no$/, () => ({title:"Not today", lightNav, html:`<div class="light" style="min-height:80svh"><section class="wrap section"><div class="narrow">
  <h1 class="d1">Thank you for being honest.</h1><p class="lede mt3" style="color:var(--mute)">That's a real answer, and we respect it. We haven't saved anything about this choice, we won't follow you around the internet with ads, and there's nothing to unsubscribe from.</p>
  <p class="mt3" style="font-size:18px">If you ever want to come back, the stories will still be here.</p>
  <div class="grid mt4" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    <a class="opt" href="#/discover"><span><span class="t">Keep watching stories</span><span class="d">No strings attached.</span></span></a>
    <a class="opt" href="#/questions"><span><span class="t">Read common questions</span><span class="d">If something is in the way.</span></span></a>
    <a class="opt" href="#/"><span><span class="t">Back to the start</span><span class="d">That's fine too.</span></span></a></div></div></section></div>`}));

/* ---------- DISCIPLESHIP DASHBOARD ---------- */
A.route(/^\/journey$/, () => {
  const done = S.journey.done, next = M.modules.find(m => !done.includes(m.n)) || M.modules[9];
  const saved = S.saved.map(A.story).filter(Boolean);
  const cw = Object.entries(S.progress).sort((a,b) => b[1].at - a[1].at).slice(0, 4);
  const ch = S.church && M.churches.find(c => c.id === S.church.id);
  const stages = ["Request sent", "Accepted by church", "First contact", "Connected"];
  return {title:"My Journey", lightNav, html:`<div class="light" style="min-height:100svh"><section class="wrap" style="padding-block:56px 80px"><div class="max">
  <div class="row between"><div><p class="mono" style="color:var(--mute)">My Journey · stored on this device</p><h1 class="d1 mt1">Your Story<br>Begins Here</h1></div>
    ${S.journey.decision ? `<span class="tag" style="color:var(--mute)">${S.journey.decision.type === "first" ? "Began following Jesus" : S.journey.decision.type === "recommit" ? "Came back to Jesus" : "Taking a first step"} · ${new Date(S.journey.decision.at).toLocaleDateString("en-GB",{day:"numeric",month:"long"})}</span>` : ""}</div>
  <p class="lede mt2 mb4" style="color:var(--mute);max-width:50ch">Ten short steps for the first weeks of following Jesus. Each one has a film, a Bible passage and one practical step. Go at your own pace — this isn't a race.</p>
  <div class="dash">
    <div class="stack">
      <a class="panel" href="#/journey/${next.n}" style="display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:20px;align-items:center;background:var(--ink);color:var(--paper);border-color:var(--ink)">
        <div><p class="mono" style="color:var(--fog)">${done.length ? "Up next" : "Start here"} · Step ${next.n} of 10</p><div class="d3 mt1">${esc(next.t)}</div><p class="mt1" style="color:var(--fog);font-size:15px">Short film with ${esc(A.story(next.film).name)} · ${esc(next.r)}</p><span class="btn btn-primary btn-s mt1">${I.play}${done.length ? "Continue" : "Begin"}</span></div>
        <div class="frame" style="aspect-ratio:4/5"><img src="${A.media(A.story(next.film),"p")}" alt=""></div></a>
      <div class="panel"><div class="row between"><div class="h4">The ten steps</div><span class="mono" style="color:var(--mute)">${done.length} of 10</span></div>
        <div class="progress-line mt2"><i style="width:${done.length * 10}%"></i></div>
        <ol class="module-list mt2">${M.modules.map(m => `<li class="${done.includes(m.n) ? "done" : m === next ? "cur" : ""}"><a href="#/journey/${m.n}"><span class="dot">${done.includes(m.n) ? I.check.replace("<svg",'<svg style="width:14px;height:14px"') : m.n}</span><span><span class="mt">${esc(m.t)}</span></span><span class="mono" style="color:var(--mute)">${done.includes(m.n) ? "Done" : "8 min"}</span></a></li>`).join("")}</ol></div>
    </div>
    <div class="stack">
      <div class="panel"><div class="h4">Your church</div>${ch ? `<p class="mt1"><strong>${esc(ch.name)}</strong><br><span style="color:var(--mute);font-size:14px">${esc(ch.city)} · ${esc(ch.contact)}</span></p>
        <ol class="timeline mt2">${stages.map((x, i) => `<li class="${i < S.church.stage ? "done" : i === S.church.stage ? "now" : ""}"><span class="dot">${i < S.church.stage ? I.check : ""}</span><span style="font-size:14px">${x}${i===0 ? " <span style='color:var(--mute)'>(simulated)</span>" : ""}</span></li>`).join("")}</ol>
        ${S.church.stage < 3 ? `<button class="btn btn-ghost btn-s" data-adv>Simulate next church update</button>` : ""} <button class="btn btn-ghost btn-s" data-wd>Withdraw consent</button>`
        : `<p class="mt1" style="color:var(--mute);font-size:15px">Following Jesus is meant to be done with others. Find a local church — we'll only introduce you if you ask.</p><a class="btn btn-primary btn-s" href="#/churches">Find a church</a>`}</div>
      <div class="panel"><div class="h4">Conversations</div>${S.talk.length ? S.talk.map(x => `<p class="mt1" style="font-size:14px"><span class="status warn">${esc(x.status)}</span><br><span style="color:var(--mute)">${esc(x.method)} · ${esc(x.lang)} · ${new Date(x.at).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"})}</span></p>`).join("") : `<p class="mt1" style="color:var(--mute);font-size:15px">Want to talk to someone about what you're discovering?</p>`}<a class="btn btn-ghost btn-s mt1" href="#/respond/talk">Talk to a real person</a></div>
      <div class="panel"><div class="h4">Saved stories</div>${saved.length ? `<div class="grid mt2" style="grid-template-columns:1fr 1fr;gap:8px">${saved.slice(0,4).map(s => `<a href="#/story/${s.slug}" class="frame" style="aspect-ratio:4/5"><img src="${A.media(s,"p")}" alt="${esc(s.name)}"><div class="scrim"></div><span class="mono-s" style="position:absolute;bottom:8px;left:8px;z-index:3;color:#fff">${esc(s.name)}</span></a>`).join("")}</div>` : `<p class="mt1" style="color:var(--mute);font-size:15px">Stories you save appear here.</p>`}</div>
      ${cw.length ? `<div class="panel"><div class="h4">Continue watching</div>${cw.map(([k, p]) => { const s = A.story(k.split(":")[0]); return s ? `<a href="#/story/${s.slug}" class="row mt2" style="flex-wrap:nowrap"><span class="frame" style="width:54px;aspect-ratio:1;flex:none"><img src="${A.media(s,"p")}" alt=""></span><span style="flex:1;font-size:14px"><strong>${esc(s.name)}</strong> · ${k.endsWith("film") ? "The Story" : "Clip"}<span class="progress-line mt1" style="display:block"><i style="width:${Math.round(p.t/p.d*100)}%"></i></span></span></a>` : ""; }).join("")}</div>` : ""}
      <div class="panel" style="background:transparent"><div class="h4">Your data</div><p class="mt1" style="color:var(--mute);font-size:14px">Everything on this page lives in this browser only. No account, no server.</p><button class="btn btn-ghost btn-s" data-reset>Delete everything on this device</button></div>
    </div></div></div></section></div>`,
  mount: () => {
    const adv = $("[data-adv]"); if (adv) adv.onclick = () => { S.church.stage++; A.save(); A.render(); };
    const wd = $("[data-wd]"); if (wd) wd.onclick = () => { S.church = null; A.save(); A.toast("Consent withdrawn. In production the church would be notified to delete your details."); A.render(); };
    $("[data-reset]").onclick = () => A.confirm("Delete everything on this device?", "Your progress, saved stories, reflections and simulated requests will be removed from this browser.", "Delete everything", A.reset);
  }};
});

/* ---------- MODULE ---------- */
A.route(/^\/journey\/(\d+)$/, n => {
  const m = M.modules[+n - 1]; if (!m) { location.hash = "#/journey"; return {html:""}; }
  const s = A.story(m.film), done = S.journey.done.includes(m.n), nx = M.modules[m.n];
  return {title:m.t, lightNav, html:`<div class="light"><section class="wrap" style="padding-block:48px 96px"><div class="max" style="max-width:1100px">
  <a class="mono" href="#/journey" style="color:var(--mute)">← Your Story Begins Here</a>
  <div class="row between mt3"><p class="mono mb0" style="color:var(--mute)">Step ${m.n} of 10</p>${done ? `<span class="status ok">Completed</span>` : ""}</div>
  <h1 class="d1 mt1">${esc(m.t)}</h1>
  <div class="cols2 mt4" style="grid-template-columns:minmax(0,420px) 1fr;gap:40px;align-items:start">
    <div><div id="mv"></div><p class="mono mt1" style="color:var(--mute)">Short film · ${esc(s.name)} (illustrative)</p></div>
    <div><blockquote class="scripture" style="margin-top:0;--story-accent:var(--daybreak)"><p class="voice q3">${esc(m.v)}</p><cite class="mono" style="color:var(--mute)">${esc(m.r)}</cite></blockquote>
      <p style="font-size:19px;line-height:1.6">${esc(m.e)}</p>
      <div class="panel mt3"><label class="h4" for="rf">Reflect</label><p class="mt1" style="color:var(--mute)">${esc(m.q)}</p><textarea id="rf" class="input" placeholder="Write as much or as little as you like.">${esc(S.journey.reflections[m.n] || "")}</textarea><p class="mono mt1 mb0" style="color:var(--mute)">${I.shield.replace("<svg",'<svg style="width:12px;height:12px;display:inline;vertical-align:-1px"')} Private · saved on this device only</p></div>
      <div class="panel mt2"><div class="h4">Pray <span style="font-weight:400;color:var(--mute)">(optional)</span></div><p class="serif q4 mt1 mb0">${esc(m.p)}</p></div>
      <div class="panel mt2"><div class="h4">This week</div><p class="mt1 mb0">${esc(m.step)}</p></div>
      <div class="row mt3"><button class="btn btn-primary" data-done>${done ? "Completed" : "Mark as done"}${I.check}</button>${nx ? `<a class="btn btn-ghost" href="#/journey/${nx.n}">Next: ${esc(nx.t)}</a>` : ""}</div>
      <p class="mt3" style="font-size:14px;color:var(--mute)">Questions about this step? <a class="link" href="#/respond/talk">Talk to someone</a> · ${m.n === 7 || m.n === 8 ? `<a class="link" href="#/churches">Find a local church</a>` : `<a class="link" href="#/story/${s.slug}">Watch ${esc(s.name.split(" ")[0])}'s full story</a>`}</p></div></div>
  </div></section></div>`,
  mount: () => {
    const p = A.player({src:A.media(s,"clip"), poster:A.media(s,"p"), kind:"portrait", id:`${s.slug}:clip`, title:m.t, tracks:A.tracks(s,"clip")}); $("#mv").append(p.el);
    $("#rf").oninput = e => { S.journey.reflections[m.n] = e.target.value; A.save(); };
    $("[data-done]").onclick = () => { if (!S.journey.done.includes(m.n)) S.journey.done.push(m.n); S.journey.started = true; A.save(); A.track("module_done", {n:m.n}); A.toast(nx ? "Nice. Step " + (m.n + 1) + " is ready when you are." : "You've completed all ten steps."); A.render(); };
  }};
});

/* ---------- CHURCH DIRECTORY ---------- */
A.route(/^\/churches$/, () => {
  const cities = [...new Set(M.churches.map(c => c.city))], langs = [...new Set(M.churches.flatMap(c => c.lang))], sup = [...new Set(M.churches.flatMap(c => c.support))];
  return {title:"Find a church", lightNav, html:`<div class="light"><section class="wrap section"><div class="max">
  <p class="mono" style="color:var(--mute)">Church network · fictional demo listings</p><h1 class="d1 mt1">Find a church</h1>
  <p class="lede mt2" style="color:var(--mute);max-width:52ch">Every partner church is verified, has safeguarding standards in place, and has committed to welcoming new people well. You choose — we only introduce you if you ask.</p>
  <div class="row mt4" style="gap:10px"><select class="input" id="fc" style="width:auto" aria-label="City"><option value="">All cities</option>${cities.map(c => `<option>${c}</option>`).join("")}</select>
    <select class="input" id="fl" style="width:auto" aria-label="Language"><option value="">Any language</option>${langs.map(c => `<option>${c}</option>`).join("")}</select>
    <select class="input" id="fs" style="width:auto" aria-label="Support offered"><option value="">Any support</option>${sup.map(c => `<option>${c}</option>`).join("")}</select></div>
  <p class="mono mt3" id="cc" style="color:var(--mute)" aria-live="polite"></p>
  <div id="cl" class="grid mt1" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))"></div></div></section></div>`,
  mount: () => {
    const draw = () => {
      const c = $("#fc").value, l = $("#fl").value, sp = $("#fs").value;
      const r = M.churches.filter(x => (!c || x.city === c) && (!l || x.lang.includes(l)) && (!sp || x.support.includes(sp)));
      $("#cc").textContent = r.length + " churches";
      $("#cl").innerHTML = r.map(x => `<button class="panel" data-ch="${x.id}" style="text-align:left;display:flex;flex-direction:column;gap:10px;min-height:230px">
        <span class="row between w100"><span class="mono" style="color:var(--mute)">${esc(x.city)} · ${esc(x.area)}</span><span class="status ok">Verified</span></span>
        <span class="d3" style="font-size:26px">${esc(x.name)}</span><span style="color:var(--mute);font-size:14px">${esc(x.desc)}</span>
        <span class="row" style="gap:6px;margin-top:auto">${x.lang.map(y => `<span class="tag" style="color:var(--mute)">${y}</span>`).join("")}${x.support.slice(0,2).map(y => `<span class="tag" style="color:var(--mute)">${y}</span>`).join("")}</span></button>`).join("");
      $$("[data-ch]").forEach(b => b.onclick = () => open(M.churches.find(x => x.id === b.dataset.ch)));
    };
    const open = ch => A.sheet(`<p class="mono mt0" style="color:var(--mute)">${esc(ch.city)} · ${esc(ch.area)} · ${esc(ch.den)}</p><h2 class="d3 mt1">${esc(ch.name)}</h2><p class="mt2">${esc(ch.desc)}</p>
      <p style="font-size:14px;color:var(--mute)">${esc(ch.size)} · Languages: ${ch.lang.join(", ")}<br>Support: ${ch.support.join(", ")}<br>Welcome contact: ${esc(ch.contact)}</p>
      <div class="notice">${I.shield}<span>Verified partner: safeguarding policy, trained follow-up contacts, data protection agreement, and a commitment to reply within 24 hours. (Demo listing.)</span></div>
      <form id="rf" class="mt3"><div class="h4 mb2">Ask to be introduced</div>
        <div class="field"><label for="rn">First name</label><input id="rn" class="input" required autocomplete="given-name"></div>
        <div class="field"><label for="rc">Email or phone</label><input id="rc" class="input" required></div>
        <label class="check"><input type="checkbox" required> I consent to Stories Beyond Sundays sharing my first name and contact details with <strong>${esc(ch.name)}</strong> so that ${esc(ch.contact)} can contact me. Nothing else is shared. I can withdraw this at any time.</label>
        <div class="row mt2"><button class="btn btn-primary">Send introduction (simulated)</button><button type="button" class="btn btn-ghost" data-close>Not now</button></div></form>`, (el, close) => {
        $("#rf", el).onsubmit = e => { e.preventDefault(); S.church = {id:ch.id, stage:1, at:Date.now()}; A.save(); A.track("church_referral"); close(); A.toast("Introduction simulated — nothing was sent. Track it in My Journey."); setTimeout(() => location.hash = "#/journey", 900); };
      });
    ["fc","fl","fs"].forEach(i => $("#" + i).onchange = draw); draw();
  }};
});

/* ---------- SHARE YOUR STORY ---------- */
const STAGES = ["Draft","Submitted","Consent verified","Reviewed","Approved","Scheduled","Published"];
A.route(/^\/share$/, () => ({title:"Share your story", lightNav, html:`<div class="light"><section class="wrap" style="padding-block:56px 96px"><div class="narrow">
  <p class="mono" style="color:var(--mute)">Share your story · Step <span id="sn">1</span> of 5</p><div class="steps" aria-hidden="true">${"<i></i>".repeat(5)}</div><div id="sh"></div></div></section></div>`,
  mount: () => {
    const d = S.submission?.draft || {}; let n = 1;
    const q = (k, l, h, ta=true) => `<div class="field"><label for="${k}">${l}</label>${h ? `<span class="hint">${h}</span>` : ""}${ta ? `<textarea id="${k}" class="input" data-k="${k}">${esc(d[k]||"")}</textarea>` : `<input id="${k}" class="input" data-k="${k}" value="${esc(d[k]||"")}">`}</div>`;
    const steps = {
      1: () => `<h1 class="d2">Every story has the power to begin another.</h1><p class="lede mt2" style="color:var(--mute)">If following Jesus has changed your life, we'd love to hear it. It takes about 15 minutes. You'll decide exactly how — and whether — it's shared. Nothing is published without a conversation with our editorial team.</p>
        <div class="cols2 mt4">${q("name","Your name","",false)}${q("city","Where you live","",false)}</div>
        <div class="cols2">${q("email","Email or phone","So our editors can talk to you first.",false)}<div class="field"><label for="lang">Language of your story</label><select id="lang" class="input" data-k="lang">${["English","Deutsch","Français","Italiano","Other"].map(x => `<option ${d.lang===x?"selected":""}>${x}</option>`).join("")}</select></div></div>
        ${q("church","Church (if you have one)","Optional. Helps us include your church in follow-up.",false)}
        <label class="check"><input type="checkbox" data-k="adult" ${d.adult?"checked":""}> I'm 18 or older. <span style="color:var(--mute)">(Under 18? We'd love your story — a parent or guardian will need to submit it with you.)</span></label>`,
      2: () => `<h2 class="d2">Tell us your story</h2><p class="mt2" style="color:var(--mute)">Write the way you'd talk. Short is fine. There's no need for a dramatic before-and-after — honest is better than tidy.</p>
        ${q("before","What was life like before?","What were you looking for, carrying, or avoiding?")}${q("turn","How did you encounter Jesus?","A moment, a person, a slow journey — whatever is true.")}${q("changed","What has changed?","And, if you're comfortable, what is still hard.")}${q("today","What does life look like today?","")}
        <div class="notice">${I.heart}<span>If your story involves abuse, self-harm or a crisis you're still in, please look after yourself first. Our editors will talk with you before anything is shared, and <a class="link" href="#/help">support is available now</a>.</span></div>`,
      3: () => `<h2 class="d2">Video and photos</h2><p class="mt2" style="color:var(--mute)">Optional. A phone video is fine — or book a session with our film team in Zürich.</p>
        <div class="field mt3"><label for="vf">Upload a video or photos</label><input id="vf" type="file" class="input" accept="video/*,image/*" multiple style="padding-top:12px"><span class="hint">Files stay in your browser in this prototype.</span></div><div id="up"></div>
        <label class="check"><input type="checkbox" data-k="studio" ${d.studio?"checked":""}> I'd like to be filmed professionally at the studio in Zürich (about 90 minutes, coffee included).</label>
        <details class="panel mt2"><summary style="cursor:pointer;font-weight:600">Tips for filming yourself</summary><ul style="color:var(--mute);font-size:15px;line-height:1.7"><li>Face a window — soft daylight on your face, nothing bright behind you.</li><li>Phone at eye level, horizontal for full stories, vertical for a short clip.</li><li>A quiet room with soft furnishings sounds better than a kitchen.</li><li>Start with a moment, not your name: “The day she found out, I sat in the car…”</li></ul></details>`,
      4: () => `<h2 class="d2">Your permissions</h2><p class="mt2" style="color:var(--mute)">You're in control. You can change these or withdraw your story at any time, even after it's published.</p>
        <fieldset class="field mt3" style="border:0;padding:0"><legend class="label mb1">How should your name appear?</legend>${[["full","Full name"],["first","First name only"],["anon","Anonymous — no name, face blurred or not shown"]].map(([k,l]) => `<label class="check" style="padding:6px 0"><input type="radio" name="nm" value="${k}" ${ (d.nm||"first")===k?"checked":""}> ${l}</label>`).join("")}</fieldset>
        ${[["p_publish","Publish my story on Stories Beyond Sundays after editorial review.",true],["p_edit","Edit my story for length and clarity. I'll approve the final version before it's published.",true],["p_translate","Translate my story and add subtitles in other languages.",false],["p_promo","Use short clips of my story in social media and campaigns.",false],["p_church","Share my story with partner churches for use in their communities.",false]].map(([k,l,r]) => `<label class="check"><input type="checkbox" data-k="${k}" ${d[k]?"checked":""}> ${l} ${r ? `<span class="tag" style="color:var(--mute)">Required to publish</span>` : `<span style="color:var(--mute)">(optional)</span>`}</label>`).join("")}
        <p style="font-size:13px;color:var(--mute)">We will never publish automatically. An editor will contact you, verify your consent, and agree the final version with you.</p>`,
      5: () => `<h2 class="d2">Ready to send?</h2><div class="panel mt3"><p class="mono" style="color:var(--mute)">${esc(d.name||"Your name")} · ${esc(d.city||"")} · ${esc(d.lang||"English")}</p><p class="serif q3 mt1">“${esc((d.turn||d.before||"Your story").slice(0,180))}${(d.turn||"").length>180?"…":""}”</p>
        <p class="mt2" style="font-size:14px;color:var(--mute)">Permissions: ${["p_publish","p_edit","p_translate","p_promo","p_church"].filter(k => d[k]).length} of 5 granted · Name: ${({full:"full name",first:"first name",anon:"anonymous"})[d.nm||"first"]}</p></div>
        <p id="serr" class="hide" role="alert" style="color:var(--alert);font-size:14px">Please add your name, a way to contact you, and some of your story.</p>`
    };
    const collect = () => { $$("[data-k]").forEach(i => d[i.dataset.k] = i.type === "checkbox" ? i.checked : i.value); const nm = $('[name=nm]:checked'); if (nm) d.nm = nm.value; S.submission = Object.assign(S.submission || {}, {draft:d, stage: S.submission?.stage || 0}); A.save(); };
    const draw = () => {
      const host = $("#sh");
      host.innerHTML = steps[n]() + `<div class="row mt4">${n > 1 ? `<button class="btn btn-ghost" data-b>Back</button>` : ""}<button class="btn btn-primary" data-n>${n < 5 ? "Continue" : "Submit story (simulated)"}${I.arrow}</button><span class="mono" style="color:var(--mute)">Draft saved on this device</span></div>`;
      $("#sn").textContent = n; $$(".steps i").forEach((i, k) => i.classList.toggle("on", k < n));
      host.querySelector("h1,h2").setAttribute("tabindex","-1"); host.querySelector("h1,h2").focus({preventScroll:true}); window.scrollTo(0,0);
      $$("[data-k]", host).forEach(i => i.addEventListener("input", collect));
      const vf = $("#vf"); if (vf) vf.onchange = () => { $("#up").innerHTML = Array.from(vf.files).map(f => `<div class="row" style="font-size:14px;padding:6px 0">${I.check.replace("<svg",'<svg style="width:16px;height:16px"')}${esc(f.name)} <span style="color:var(--mute)">${(f.size/1e6).toFixed(1)} MB · ready</span></div>`).join(""); d.files = Array.from(vf.files).map(f => f.name); collect(); };
      const b = $("[data-b]"); if (b) b.onclick = () => { collect(); n--; draw(); };
      $("[data-n]").onclick = () => { collect();
        if (n === 5) { if (!d.name || !d.email || !(d.before||d.turn)) { $("#serr").classList.remove("hide"); return; } S.submission.stage = 1; S.submission.at = Date.now(); S.submission.log = [{s:1, at:Date.now()}]; A.save(); A.track("story_submitted"); location.hash = "#/share/status"; return; }
        n++; draw(); };
    };
    draw();
  }}));

A.route(/^\/share\/status$/, () => {
  const sub = S.submission;
  if (!sub || !sub.stage) return {lightNav, html:`<div class="light"><section class="wrap section"><div class="narrow"><h1 class="d2">No story submitted yet</h1><a class="btn btn-primary mt3" href="#/share">Share your story</a></div></section></div>`};
  const st = sub.stage;
  return {title:"Your story's progress", lightNav, html:`<div class="light"><section class="wrap section"><div class="narrow">
  <p class="mono" style="color:var(--mute)">Your story · ${sub.withdrawn ? "Withdrawn" : STAGES[st]}</p><h1 class="d2 mt1">Thank you, ${esc(sub.draft.name||"")}.</h1>
  <p class="lede mt2" style="color:var(--mute)">${sub.withdrawn ? "Your story has been withdrawn. In production, it would be removed from the platform and partner channels within 48 hours, and your data deleted." : "Here's where your story is. An editor will be in touch before anything changes, and nothing is published without your final approval."}</p>
  <ol class="timeline mt4">${STAGES.map((x, i) => `<li class="${sub.withdrawn ? "" : i < st ? "done" : i === st ? "now" : ""}"><span class="dot">${i < st && !sub.withdrawn ? I.check : ""}</span><span><strong>${x}</strong><br><span style="color:var(--mute);font-size:14px">${({0:"Saved on your device",1:"Received by the editorial team",2:"An editor confirms your permissions with you by phone or video",3:"Edited with care; you approve the final version",4:"Approved for publication",5:"Publication date agreed with you",6:"Live on Stories Beyond Sundays"})[i]}</span></span></li>`).join("")}</ol>
  ${sub.withdrawn ? "" : `<div class="row mt3"><button class="btn btn-ghost" data-sim ${st >= 6 ? "disabled" : ""}>Simulate editorial progress (demo)</button><button class="btn btn-ghost" data-corr>Request a correction</button><button class="btn btn-ghost" data-wd style="color:var(--alert)">Withdraw my story</button></div>`}
  ${simNote("Prototype: your story stays in this browser. Editors see a simulated copy in the Admin demo.")}</div></section></div>`,
  mount: () => {
    const sim = $("[data-sim]"); if (sim) sim.onclick = () => { sub.stage = Math.min(6, sub.stage + 1); sub.log.push({s:sub.stage, at:Date.now()}); A.save(); A.render(); };
    const c = $("[data-corr]"); if (c) c.onclick = () => A.sheet(`<h2 class="d3 mt0">Request a correction</h2><div class="field mt2"><label for="ct">What should change?</label><textarea id="ct" class="input"></textarea></div><button class="btn btn-primary" data-close>Send to editor (simulated)</button>`);
    const w = $("[data-wd]"); if (w) w.onclick = () => A.confirm("Withdraw your story?", "It will be removed from the platform and partner channels. You can submit again later.", "Withdraw story", () => { sub.withdrawn = true; A.save(); A.render(); });
  }};
});

/* ---------- TRUST / HELP / ABOUT ---------- */
A.route(/^\/help$/, () => ({title:"Support", lightNav, html:`<div class="light"><section class="wrap section"><div class="narrow">
  <h1 class="d1">Need support now?</h1><p class="lede mt2" style="color:var(--mute)">Stories and prayer matter. They're not a substitute for urgent help or professional care. If you're not safe, please reach out now.</p>
  <div class="grid mt4">${M.support.map(x => `<div class="panel"><div class="row between"><div class="h4">${esc(x.name)}</div><span class="d3" style="font-size:30px">${esc(x.n)}</span></div><p class="mt1 mb0" style="color:var(--mute)">${esc(x.d)}</p></div>`).join("")}</div>
  <p class="mt3" style="font-size:14px;color:var(--mute)">Numbers shown are for Switzerland. A live product detects your country (without storing it) and shows local services.</p>
  <a class="btn btn-ghost mt2" href="#/respond/talk">Talk to someone from our team</a></div></section></div>`}));

A.route(/^\/trust$/, () => ({title:"Privacy & safeguarding", lightNav, nav:"untranslated", html:`<div class="light"><section class="wrap section"><div class="max" style="max-width:1000px">
  <p class="mono" style="color:var(--mute)">Trust</p><h1 class="d1 mt1">Privacy & safeguarding</h1><p class="lede mt2" style="color:var(--mute);max-width:52ch">What someone believes is among the most personal things about them. We treat it that way — under Swiss data protection law (revFADP) and GDPR.</p>
  <div class="grid mt4" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">${[
   ["No account needed","Watching stories, exploring the gospel and responding never require personal details."],
   ["Explicit, separate consent","Contact, church introductions, emails and analytics each have their own opt-in. Saying no to one never affects the others."],
   ["No religious ad profiling","We don't build audiences from your responses, searches or viewing, and we don't use advertising pixels. A “Not today” is not recorded at all."],
   ["Churches see only what you share","Partner churches only ever receive referrals you explicitly asked for — first name and contact details, nothing else."],
   ["Data minimisation","We collect the least we can, store it in Switzerland, encrypt it, and delete contact requests after 12 months by default."],
   ["You stay in control","Download, correct or delete your data, withdraw consent, or withdraw a published story at any time."],
   ["Safeguarding","Partner churches are verified with safeguarding policies, trained contacts and background checks. Under-16s are never placed in private one-to-one contact."],
   ["Human escalation","Messages or stories mentioning abuse, suicide or crisis are escalated to a trained safeguarding lead, with emergency resources shown immediately."],
   ["No AI pastoral advice","We don't present automated responses, prayer or testimony as a substitute for medical or mental health care."]
  ].map(([h,p]) => `<div class="panel"><div class="h4">${h}</div><p class="mt1 mb0" style="color:var(--mute);font-size:15px">${p}</p></div>`).join("")}</div></div></section></div>`}));

A.route(/^\/about$/, () => ({title:"About this prototype", lightNav, html:`<div class="light"><section class="wrap section"><div class="narrow">
  <p class="mono" style="color:var(--mute)">About this prototype</p><h1 class="d2 mt1">What's real here, and what isn't</h1>
  <div class="stack mt3" style="font-size:17px;line-height:1.6">
  <p><strong>All thirteen stories are fictional.</strong> The people, quotes, churches, names and numbers were written to demonstrate the experience. They are not real testimonies and must be replaced with real, consented stories before launch.</p>
  <p><strong>All imagery and film is original and procedurally generated</strong> — backlit, out-of-focus silhouettes, deliberately without real faces, so no real person is attached to a fictional faith story. The films have an ambient score and subtitles but no voices. Real productions will follow the art direction in the brand system.</p>
  <p><strong>Everything you do stays in this browser.</strong> Responses, contact requests, church introductions, submissions and account sign-ups are simulated. Nothing is sent to anyone. You can delete everything in My Journey.</p>
  <p><strong>What works:</strong> video playback with subtitles (EN, and DE for four clips), speed, scrubbing, full screen and keyboard controls; the vertical clip feed; saving; continue watching; filters and natural-language search; the gospel and all four response paths; discipleship progress; church directory and referral flow; story submission and editorial tracker; church partner dashboard; admin demo; investor page; English/German interface.</p>
  <p><strong>Not in the prototype:</strong> real accounts, servers, email/SMS delivery, adaptive streaming (HLS), CMS, QR code generation, real analytics. See the developer specification in <code>docs/</code>.</p></div>
  <div class="row mt4"><a class="btn btn-primary" href="#/">Back to the stories</a><a class="btn btn-ghost" href="#/brand">Brand system</a><button class="btn btn-ghost" onclick="MSYS.App.reset()">Reset prototype data</button></div></div></section></div>`}));
})();
