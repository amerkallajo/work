const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { test } = require('node:test');

test('a sample stay survives a language change and an inventory conflict', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    for (const [lang, width] of [
      ['en', 1440],
      ['de', 820],
      ['ar', 360],
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      const click = (action) =>
        page
          .locator('[data-act="' + action + '"]:visible')
          .first()
          .click();
      const total = async () => Number((await page.innerText('.total dd')).replace(/\D/g, ''));
      const base = process.env.DEMO_URL || 'http://127.0.0.1:4211/';
      await page.goto(base + '?lang=' + lang);
      await page.waitForSelector('h1');
      assert.equal(await page.locator('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr');
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
      await click('guests');
      await click('count-4');
      await click('search');
      assert.equal(await page.locator('.result:enabled').count(), 1);
      await click('room-2');
      await page.locator('[data-extra]').first().check();
      await page.locator('dialog select').selectOption(lang === 'en' ? 'ar' : 'en');
      await page.locator('[data-extra]').last().check();
      await click('confirm');
      assert.equal(await total(), 1825);
      await click('restart');
      await click('arrival');
      await click('following');
      await page.locator('button[data-date$="-25"]').click();
      await page.locator('button[data-date$="-27"]').click();
      await click('plus');
      await click('apply');
      await click('search');
      assert.equal(await page.locator('.result:enabled').count(), 0);
      await click('edit');
      await click('minus');
      await click('apply');
      await click('room-0');
      await click('confirm');
      assert.equal(await total(), 560);
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
