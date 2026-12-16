// Automated multiplayer test scaffold (two simulated remote users).
// Run: node tests/multiplayer.test.cjs [--delay ms] [--jitter ms] [--duplicate 0..1] [--seed n]
// See tests/README.md.
//
// TODO for a real game: replace the seeded random actions below with the
// game's own moves, play a FULL match on both pages, accept the rematch on
// both sides (double consent), and assert the final score is mirrored.
// This scaffold only proves: lobby create/join by code, both players leave
// the lobby, seeded actions + resize mid-match, no page/console errors.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  fs.readFile(path.join(root, p), (e, d) => { if (e) { res.writeHead(404); res.end(); } else { res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'text/plain' }); res.end(d); } });
});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i >= 0 ? +process.argv[i + 1] : d; };
let seed = arg('seed', 12345) >>> 0;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const logs = [];
(async () => {
  await new Promise(r => server.listen(0, r));
  const url = 'http://127.0.0.1:' + server.address().port + '/index.html';
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 800, height: 600 }, reducedMotion: 'reduce' });
  const fake = fs.readFileSync(path.join(__dirname, 'fake-firebase.js'), 'utf8');
  await ctx.addInitScript(() => { delete window.RTCPeerConnection; }); // relay path only
  await ctx.addInitScript(o => { window.__FAKE_FB__ = o; },
    { delay: arg('delay', 0), jitter: arg('jitter', 0), duplicate: arg('duplicate', 0), seed: arg('seed', 12345) });
  await ctx.route('https://www.gstatic.com/firebasejs/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: fake }));
  async function mkPage(name) {
    const p = await ctx.newPage();
    p.on('console', m => { if (m.type() === 'error' && !/AudioContext/.test(m.text())) logs.push(name + ' console: ' + m.text()); });
    p.on('pageerror', e => logs.push(name + ' PAGEERROR: ' + e.message));
    await p.goto(url);
    return p;
  }
  const host = await mkPage('HOST'), guest = await mkPage('GUEST');
  await sleep(500);
  await host.click('#btn-online');
  await host.waitForSelector('.ppl-btn.primary', { timeout: 20000 });
  await host.click('.ppl-btn.primary');
  await host.waitForSelector('.ppl-code', { timeout: 30000 });
  const code = (await host.$eval('.ppl-code', e => e.textContent)).trim();
  console.log('CODE', code);
  await guest.click('#btn-online');
  await guest.waitForSelector('.ppl-box .ppl-btn', { timeout: 20000 });
  const btns = await guest.$$('.ppl-box .ppl-btn');
  await btns[1].click();
  await guest.fill('.ppl-input', code);
  await guest.keyboard.press('Enter');
  await sleep(2500);
  const lobbyGone = async p => p.evaluate(() => !document.querySelector('.ppl-code') &&
    ![...document.querySelectorAll('.ppl-box')].some(e => e.offsetParent !== null));
  console.log('lobby gone host/guest:', await lobbyGone(host), await lobbyGone(guest));
  // seeded actions on both sides + a resize/rotation mid-match
  for (const p of [host, guest]) {
    for (let i = 0; i < 20; i++) {
      const a = rnd();
      if (a < 0.5) await p.mouse.click(60 + rnd() * 680, 80 + rnd() * 440).catch(() => {});
      else await p.keyboard.press(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'KeyA', 'KeyD', 'KeyW', 'KeyS'][Math.floor(rnd() * 9)]).catch(() => {});
      await sleep(120);
    }
  }
  await host.setViewportSize({ width: 420, height: 800 });
  await guest.setViewportSize({ width: 800, height: 420 });
  await sleep(1200);
  const ok = (await lobbyGone(host)) && (await lobbyGone(guest));
  console.log('complete:', ok, 'errors:', logs.length);
  logs.slice(0, 20).forEach(l => console.log(l));
  await browser.close(); server.close();
  process.exit(ok && logs.length === 0 ? 0 : 1);
})().catch(e => { console.error('FATAL', e.message); logs.slice(0, 20).forEach(l => console.log(l)); process.exit(2); });
