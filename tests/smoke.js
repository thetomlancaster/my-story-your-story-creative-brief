const { chromium } = require('playwright');
const OUT = process.argv[2], W = +(process.argv[3]||1440), H = +(process.argv[4]||900), only = process.argv[5];
const routes = ["/","/discover","/discover?topic=peace","/topics","/collection/zurich","/clips/lea-brunner","/story/jonas-keller","/search?q=I%20feel%20lost","/jesus","/respond/yes","/respond/more","/respond/talk","/respond/no","/journey","/journey/3","/churches","/share","/partner","/partner/register","/partner/dashboard","/partner/dashboard/referrals","/admin","/admin/editorial","/admin/analytics","/invest","/brand","/trust","/help","/about","/questions"];
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({viewport:{width:W,height:H}, deviceScaleFactor:1});
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  await p.goto('http://localhost:8766/'); await p.evaluate(() => { localStorage.setItem('msys.v1', JSON.stringify({analytics:false})); });
  for (const r of (only ? only.split(",") : routes)) {
    errs.length = 0;
    await p.goto('http://localhost:8766/#' + r); await p.waitForTimeout(1300);
    const name = r.replace(/[^\w]+/g, '_') || 'home';
    await p.screenshot({path:`${OUT}/${W}-${name}.png`});
    const imgs = await p.evaluate(() => Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('loading') !== 'lazy').map(i => i.src));
    console.log(r, errs.length ? 'ERR ' + errs.join(' | ').slice(0,300) : 'ok', imgs.length ? 'BROKEN IMG ' + imgs.join(',') : '');
  }
  await b.close();
})();
