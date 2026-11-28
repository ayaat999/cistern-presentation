// يصوّر الشريحة 1 بـ Chromium headless (swiftshader): node preview.js 0.8 1.2 2 4 8
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, 'shots'); fs.mkdirSync(out, { recursive: true });
const html = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"></head><body>' + fs.readFileSync(path.join(__dirname, 'deck.html'), 'utf8') + '</body></html>';
const file = path.join(out, '_wrapped.html'); fs.writeFileSync(file, html);
const times = process.argv.slice(2); if (!times.length) times.push('fade@8');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const arg of times) { const [tr, t] = arg.includes('@') ? arg.split('@') : ['fade', arg];
    const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    pg.on('console', m => console.log('console:', m.text().slice(0, 300)));
    pg.on('pageerror', e => console.log('pageerror:', String(e).slice(0, 300)));
    await pg.goto('file://' + file + '?tr=' + tr + '&t=' + t);
    await pg.waitForFunction('window.__ready===true', null, { timeout: 30000 });
    await pg.waitForTimeout(300);
    const f = path.join(out, 's1_' + tr + '_' + t + '.png'); await pg.screenshot({ path: f }); console.log(f);
    await pg.close();
  }
  await b.close();
})();
