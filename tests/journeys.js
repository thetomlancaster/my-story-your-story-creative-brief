const { chromium } = require('playwright');
const U = 'http://localhost:8766/';
const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
(async () => {
  const b = await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  const p = await (await b.newContext({viewport:{width:1440,height:900}})).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto(U); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
  // A: curious visitor — one click from home plays a clip with captions
  await p.click('.feature a.btn-primary'); await p.waitForTimeout(4500);
  const v = await p.evaluate(() => { const v = [...document.querySelectorAll('.slide video')].find(x => !x.paused); const c = document.querySelector('.slide .cap span:not([hidden])'); return v && {t:v.currentTime, src:v.currentSrc.split('/').pop(), cap:c && c.textContent}; });
  ok(v && v.t > 1, 'A: clip plays from homepage in one click ' + JSON.stringify(v));
  ok(v && v.cap, 'A: subtitles render in clip');
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(2500);
  ok(await p.evaluate(() => location.hash), 'A: next clip via keyboard → ' + await p.evaluate(() => location.hash));
  ok(await p.evaluate(() => [...document.querySelectorAll('video')].filter(v => !v.paused).length) === 1, 'A: only one video plays at a time');
  await p.click('.slide:nth-child(2) a.btn-primary'); await p.waitForTimeout(1200);
  ok((await p.evaluate(() => location.hash)).startsWith('#/story/'), 'A: expand to full story ' + await p.evaluate(() => location.hash));
  await p.click('[data-watch="film"]'); await p.waitForTimeout(3500);
  const f = await p.evaluate(() => { const v = document.querySelector('#pl video'); return {t:v.currentTime, d:v.duration, cap: document.querySelector('#pl .cap span').textContent}; });
  ok(f.t > 1 && f.d > 150, 'A: film plays ' + JSON.stringify(f));
  await p.focus('#pl .player'); await p.keyboard.press('l'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector('#pl video').currentTime) > 10, 'A: keyboard seek (L) works');
  await p.click('#pl [data-a=set]'); await p.click('#pl .menu [data-r="1.5"]');
  ok(await p.evaluate(() => document.querySelector('#pl video').playbackRate) === 1.5, 'A: playback speed');
  await p.click('#tr button:nth-child(5)'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => document.querySelector('#pl video').currentTime) > 20, 'A: transcript click seeks');
  // B: responder
  await p.goto(U + '#/jesus'); await p.waitForTimeout(500);
  await p.click('a.yes'); await p.waitForTimeout(400);
  await p.click('[data-k=first]'); await p.click('[data-next]'); await p.click('[data-next]'); await p.click('[data-prayed]'); await p.waitForTimeout(400);
  await p.click('#wv .big'); await p.waitForTimeout(3000);
  ok(await p.evaluate(() => document.querySelector('#wv video').currentTime) > 1, 'B: welcome film plays');
  await p.click('[data-next]'); await p.waitForTimeout(300);
  await p.click('a[href="#/journey/1"]'); await p.waitForTimeout(600);
  await p.fill('#rf', 'He is kinder than I expected.'); await p.click('[data-done]'); await p.waitForTimeout(500);
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('msys.v1')));
  ok(st.responses.yes === 1 && st.responses.first === 1 && st.journey.done.includes(1), 'B: first-time decision recorded locally + module 1 complete');
  // C: new believer → talk + church
  await p.goto(U + '#/respond/talk'); await p.waitForTimeout(400);
  await p.click('button.btn-primary.mt2'); ok(await p.isVisible('#terr'), 'C: validation message on empty talk form');
  await p.fill('#tn', 'Sam'); await p.fill('#tc', 'sam@example.org'); await p.check('#tk'); await p.click('button.btn-primary.mt2'); await p.waitForTimeout(400);
  ok(await p.isVisible('#tdone'), 'C: talk request (simulated) confirmation');
  await p.goto(U + '#/churches'); await p.waitForTimeout(400);
  await p.selectOption('#fc', 'Zürich'); ok(await p.evaluate(() => document.querySelectorAll('[data-ch]').length) === 3, 'C: directory filter by city');
  await p.click('[data-ch="kreis4"]'); await p.fill('#rn', 'Sam'); await p.fill('#rc', 'sam@example.org'); await p.check('#rf input[type=checkbox]'); await p.click('#rf button.btn-primary'); await p.waitForTimeout(1500);
  await p.click('[data-adv]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('msys.v1')).church.stage) === 2, 'C: consented referral created and accepted (simulated)');
  // D: storyteller
  await p.goto(U + '#/share'); await p.waitForTimeout(400);
  await p.fill('#name', 'Ana'); await p.fill('#email', 'ana@example.org'); await p.click('[data-n]');
  await p.fill('#turn', 'A friend invited me to read Mark with her.'); await p.click('[data-n]'); await p.click('[data-n]');
  await p.check('[data-k=p_publish]'); await p.check('[data-k=p_edit]'); await p.click('[data-n]'); await p.click('[data-n]'); await p.waitForTimeout(500);
  ok((await p.evaluate(() => location.hash)) === '#/share/status', 'D: story submitted → tracker');
  await p.click('[data-sim]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('msys.v1')).submission.stage) === 2, 'D: editorial progress visible to storyteller');
  // E: church partner
  await p.goto(U + '#/partner/register'); await p.waitForTimeout(300);
  await p.click('[data-n]'); for (let i = 0; i < 3; i++) { await p.$$eval('#rg [required]', cs => cs.forEach(c => c.checked = true)); await p.click('[data-n]'); }
  ok(await p.isVisible('text=Submitted for verification'), 'E: church registration submitted');
  await p.goto(U + '#/partner/dashboard/referrals'); await p.waitForTimeout(400);
  await p.selectOption('[data-as="0"]', 'Lukas B.'); await p.click('[data-acc="0"]'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('msys.v1')).partner.referrals[0].status) === 'Accepted', 'E: church accepts + assigns referral');
  // F: admin
  await p.goto(U + '#/admin/editorial'); await p.waitForTimeout(400);
  await p.click('[data-adv="S-YOU"]'); await p.waitForTimeout(300);
  await p.goto(U + '#/admin/churches'); await p.waitForTimeout(300); await p.click('[data-appr="0"]'); await p.waitForTimeout(300);
  await p.goto(U + '#/admin/collections'); await p.fill('#ct', 'Advent week one'); await p.check('#cf input[value=lea-brunner]'); await p.check('#cf input[value=kenji-arai]'); await p.click('#cf button'); await p.waitForTimeout(600);
  ok((await p.evaluate(() => location.hash)).startsWith('#/collection/c'), 'F: admin creates collection → live page');
  await p.goto(U + '#/admin/audit'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelectorAll('.tbl tr').length) >= 3, 'F: audit log records actions');
  // search & i18n
  await p.goto(U + '#/search?q=' + encodeURIComponent("I don't know whether God exists")); await p.waitForTimeout(600);
  ok(await p.evaluate(() => document.querySelector('#sr').textContent.includes('Daniel')), 'Search: natural language finds doubt stories');
  await p.goto(U + '#/search?q=' + encodeURIComponent("I want to end my life")); await p.waitForTimeout(600);
  ok(await p.evaluate(() => document.querySelector('#sr').textContent.includes('143')), 'Search: crisis phrasing surfaces support first');
  await p.goto(U); await p.waitForTimeout(400); await p.click('.nav [data-lang=de]'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => document.body.textContent.includes('Entdecken')), 'i18n: German interface');
  await p.goto(U + '#/story/jonas-keller'); await p.waitForTimeout(300); await p.click('[data-fmt=clip]'); await p.waitForTimeout(3500);
  ok(await p.evaluate(() => /[äöüß]|Es begann|Sportwetten/.test(document.querySelector('#pl .cap span').textContent + ' ' + [...document.querySelector('#pl video').textTracks].map(t=>t.language+':'+t.mode).join())), 'i18n: German subtitles on DE clip ' + await p.evaluate(() => document.querySelector('#pl .cap span').textContent));
  console.log('console errors:', errs.length ? errs.slice(0,5) : 'none');
  await b.close();
})();
