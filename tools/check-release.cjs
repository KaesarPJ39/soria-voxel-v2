// Run after building and auditing the static package from the project root.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {chromium} = require('playwright');
const wiki = require('../state/wiki.json');
const status = require('../state/status.json');
const report = JSON.parse(fs.readFileSync(wiki.engine.capture_dir + '/audit_report.json'));
assert.equal(report.round, status.round);
assert.equal(wiki.round, status.round);
assert(report.webgl && report.build.mode === 'dist' && report.ok);
for (const path of ['../../studio/core/audit-playwright.mjs','../../skills/_core/reviewer-rubric.md']) {
  const hash = createHash('sha256').update(fs.readFileSync(path)).digest('hex');
  assert.equal(hash, status.engine_hashes[path.split('/').pop()]);
}
for (const file of ['index.html','three.module.min.js']) {
  assert(fs.readFileSync('game/'+file).equals(fs.readFileSync('game/dist/'+file)));
}
const entries = Object.values(wiki.categories).flat();
const photos = new Set();
for (const e of entries) {
  assert(Object.keys(e.stats).length && fs.statSync(e.thumbnail).size);
  photos.add(createHash('sha256').update(fs.readFileSync(e.thumbnail)).digest('hex'));
}
assert.equal(photos.size, entries.length);
const server = require('node:http').createServer((req,res)=>{
  const js = req.url === '/three.module.min.js';
  res.setHeader('content-type', js ? 'text/javascript' : 'text/html; charset=utf-8');
  res.end(fs.readFileSync('game/dist/'+(js?'three.module.min.js':'index.html')));
});
server.listen(0,'127.0.0.1',async()=>{
  let browser;
  try {
    browser = await chromium.launch({channel:'chrome', args:['--enable-unsafe-swiftshader']});
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('console', e=>{if(e.type()==='error')errors.push(e.text())});
    await page.goto('http://127.0.0.1:'+server.address().port);
    await page.waitForSelector('body[data-studio-ready="1"]',{state:'attached',timeout:10000});
    await page.keyboard.press('Enter');
    await page.keyboard.press('m');
    await page.waitForSelector('#music[aria-pressed=true]');
    await page.click('#music');
    await page.waitForSelector('#music[aria-pressed=false]');
    await page.keyboard.press('F9');
    const buttons = page.locator('#list button');
    assert.equal(await buttons.count(),entries.length);
    for (const e of entries) {
      await page.locator('#list').getByRole('button',{name:e.name,exact:true}).click();
      assert((await page.textContent('#info')).includes(e.description));
    }
    await page.click('#back');
    assert(await page.evaluate(()=>__STUDIO__.goToSpot('Plaza Mayor')));
    // Face east at the existing gap between the two side galleries.
    await page.evaluate(()=>{AF.player.yaw=Math.PI});
    await page.keyboard.down('w');
    await page.waitForFunction(()=>AF.player.z>=54);
    await page.keyboard.up('w');
    await page.evaluate(()=>{AF.player.yaw=Math.PI/2});
    await page.keyboard.down('Shift');
    await page.keyboard.down('w');
    await page.waitForFunction(()=>AF.player.x>55,null,{timeout:16000});
    await page.keyboard.up('w');
    assert.deepEqual(errors,[]);
    console.log('Verified protected files, distribution,',photos.size,'photos and F9 entries, music toggle and Calle Mayor');
  } finally {
    await browser?.close();
    server.close();
  }
});
