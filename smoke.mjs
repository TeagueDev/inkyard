import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
const browser = await chromium.launch({
  channel: process.platform === 'win32' ? 'msedge' : 'chrome',
});
try {
  const p = await browser.newPage({ offline: true, viewport: { width: 1360, height: 880 } });
  p.setDefaultTimeout(2500);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(new URL('index.html', import.meta.url).href);
  const snap = async (name) => {
    if (process.env.CAPTURE) await p.screenshot({ path: name + '.png', fullPage: true });
  };
  assert.equal(await p.locator('header b').innerText(), 'inkyard');
  await snap('cover');
  assert(await p.locator('[data-time="2"]').isDisabled());
  await p.selectOption('#qty', '2');
  assert.equal(await p.textContent('#price'), '$170.00');
  await p.click('#reserve');
  await p.fill('input', 'Sam');
  await p.click('dialog button[type=submit]');
  await p.reload();
  assert.match(await p.innerText('body'), /Sam/);
  await snap('confirmed');
  await p.click('#cancel');
  await p.click('#confirm');
  await p.click('[data-class="1"]');
  await p.click('[data-date="1"]');
  assert.match(await p.innerText('main'), /Linocut/);
  await p.setViewportSize({ width: 390, height: 844 });
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepEqual(errors, []);
  console.log('Offline browser checks passed');
} finally {
  await browser.close();
}

