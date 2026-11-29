// node hooks.mjs : renders the retention hook captions as transparent PNGs (out/hook-N.png)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const HOOKS = ['COMO TUDO COMEÇOU?', 'ELE AINDA NÃO SABIA...', 'E ENTÃO CHEGOU AQUELA NOITE.', 'MAS A HISTÓRIA NÃO ACABA AQUI.'];
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('http://localhost:8124/endcard.html'); await p.waitForFunction(() => window.__ready, null, { timeout: 300000 });
await p.evaluate(() => { document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent'; });
for (const [i, h] of HOOKS.entries()) { await p.evaluate((h) => window.hook(h), h); await p.locator('#c').screenshot({ path: `out/hook-${i + 1}.png`, omitBackground: true }); }
await b.close(); console.log('hooks done');
