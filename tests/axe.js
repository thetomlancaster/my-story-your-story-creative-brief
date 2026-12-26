const { chromium } = require('playwright'); const fs = require('fs');
const src = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1440,height:900}});
  await p.goto('http://localhost:8766/'); await p.evaluate(() => localStorage.setItem('msys.v1', JSON.stringify({analytics:false})));
  for (const r of ["/","/story/marta-rossi","/discover","/jesus","/respond/talk","/journey","/churches","/share","/partner/dashboard/referrals","/admin","/invest","/brand","/search?q=peace"]) {
    await p.goto('http://localhost:8766/#' + r); await p.reload(); await p.waitForTimeout(900);
    await p.addScriptTag({content:src});
    const res = await p.evaluate(async () => (await axe.run(document, {runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v => `${v.id}(${v.impact}) x${v.nodes.length}: ${v.nodes.slice(0,2).map(n => n.target.join(' ')).join(' ; ')}`));
    console.log(r, res.length ? '\n  ' + res.join('\n  ') : 'clean');
  }
  await b.close();
})();
