const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { buffer: readBuffer } = require('node:stream/consumers');
const { chromium } = require('playwright');

const base = process.env.DEMO_URL || 'http://127.0.0.1:4410/work/vantera/';
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});
after(async () => browser?.close());

async function verifyCard(download, code) {
  assert.equal(download.suggestedFilename(), 'Vantera-Sola-' + code + '.png');
  const bytes = await readBuffer(await download.createReadStream());
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(bytes.toString('ascii', 12, 16), 'IHDR');
  assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [2160, 2700]);
  assert.ok(bytes.length > 100000, 'The card should contain photos');
}

for (const [lang, width, height] of [
  ['en', 1440, 900],
  ['de', 820, 1120],
  ['ar', 390, 844],
]) {
  test(
    lang + ' · ' + width + 'px · inspect, configure, export, share, retrieve and estimate range',
    async (t) => {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: 'reduce',
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      t.after(() => page.close());
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      });
      page.on('requestfailed', (r) => {
        const reason = r.failure()?.errorText;
        if (reason !== 'net::ERR_ABORTED' || r.resourceType() !== 'image')
          errors.push(reason + ' ' + r.url());
      });

      const q = (s) => page.locator(s);
      const click = (s) => q(s).click();
      const value = async (s) => Number((await q(s).textContent()).replace(/\D/g, ''));
      const layout = async (locale = lang) => {
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await q('html').getAttribute('lang'), locale);
        assert.equal(await q('html').getAttribute('dir'), locale === 'ar' ? 'rtl' : 'ltr');
        assert.ok(
          (await page.evaluate(() => document.documentElement.scrollWidth)) <= width + 1,
          'Horizontal overflow on ' + page.url(),
        );
        assert.deepEqual(errors, []);
      };
      const start = new URL(base);
      start.searchParams.set('lang', lang);
      await page.goto(start.href);
      await q('.hero [data-shown="front-garnet-tour"] img').waitFor();
      await layout();
      assert.equal(
        await q('.foot-end a').getAttribute('href'),
        'https://amerkallajo.github.io/' +
          (lang === 'ar' ? '' : 'portfolio/' + lang + '/') +
          'case-studies/vantera/',
      );
      assert.equal(await value('.hero .money'), 148000);
      await click('.hero [data-paint="silver"]');
      await q('.hero [data-shown="front-silver-tour"] canvas').waitFor();
      assert.equal(await q('.hero [data-paint="silver"]').getAttribute('aria-pressed'), 'true');
      assert.equal(await value('.hero .money'), 149400);
      await click('.hero [data-do=next]');
      await q('.hero [data-shown="profile-silver-tour"] canvas').waitFor();
      await page.keyboard.press(lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
      await q('.hero [data-shown="rear-silver-tour"] canvas').waitFor();
      await click('.hero [data-do=expand]');
      await q('#viewer[open] [data-shown="rear-silver-tour"] canvas').waitFor();
      await click('#viewer [data-do=next]');
      await q('#viewer [data-shown=saddle] img').waitFor();
      await page.keyboard.press('Escape');
      await q('#viewer').waitFor({ state: 'hidden' });
      await layout();

      await click('#head .header-cta');
      await q('.studio').waitFor();
      assert.equal(await value('.amount .money'), 149400);
      // Fixed totals deliberately independent of car.mjs and its pricing functions.
      for (const [tab, id, total] of [
        ['trim', 'gts', 175400],
        ['paint', 'pine', 176600],
        ['wheel', 'aero', 180200],
        ['cabin', 'graphite', 181400],
        ['extras', 'sound', 184200],
      ]) {
        await click('[data-tab=' + tab + ']');
        await click('[data-id=' + id + ']');
        assert.equal(await value('.amount .money'), total, 'Total after selecting ' + id);
        await layout();
      }
      const code = 'GTS-423-010';
      assert.equal(new URL(page.url()).searchParams.get('spec'), code);
      await click('.studio a[href="#summary"]');
      await q('[data-do=save]').waitFor();
      assert.equal(await value('.amount .money'), 184200);
      assert.equal(await q('.summary .code').textContent(), code);
      await layout();
      await click('[data-do=save]');
      assert.equal(await q('.garage-link span').textContent(), '1');

      const pending = page.waitForEvent('download');
      await click('[data-do=download]');
      await verifyCard(await pending, code);
      await click('[data-do=share]');
      await page.waitForFunction(async () =>
        (await navigator.clipboard.readText()).includes('#summary'),
      );
      const shared = new URL(await page.evaluate(() => navigator.clipboard.readText()));
      assert.equal(shared.origin, start.origin);
      assert.equal(shared.pathname, start.pathname);
      assert.equal(shared.searchParams.get('lang'), lang);
      assert.equal(shared.searchParams.get('spec'), code);
      assert.equal(shared.hash, '#summary');

      await page.goto(shared.href);
      await page.reload();
      await q('[data-do=download]').waitFor();
      assert.match(await q('main').innerText(), /Sola GTS/);
      assert.equal(await q('.summary .code').textContent(), code);
      assert.equal(await value('.amount .money'), 184200);
      await click('main a[href="#garage"]');
      await q('.saved-car').waitFor();
      await page.reload();
      await q('.saved-car').waitFor();
      assert.equal(await q('.saved-car').count(), 1);
      assert.equal(await q('.saved-car .code').textContent(), code);
      assert.equal(await value('.saved-car .amount .money'), 184200);
      assert.match(await q('.saved-car').innerText(), /Sola GTS/);
      await layout();
      await click('[data-do=remove]');
      await click('[data-do=confirm]');
      await q('.saved-car').waitFor({ state: 'detached' });
      await page.reload();
      await q('html[data-route=garage]').waitFor();
      assert.equal(await q('.saved-car').count(), 0);
      assert.equal(await q('.garage-link span').textContent(), '');

      if (await q('#head [data-do=menu]').isVisible()) {
        await click('#head [data-do=menu]');
        await click('#menu nav a[href="#range"]');
      } else await click('#head nav a[href="#range"]');
      await q('.vtr-number').waitFor();
      assert.equal(await value('.vtr-number'), 518);
      await q('input[name=charge]').press('Home');
      assert.equal(await value('.vtr-number'), 52);
      await q('input[name=temperature]').press('Home');
      assert.equal(await value('.vtr-number'), 37);
      await click('label:has(input[name=road][value=alpine])');
      assert.equal(await value('.vtr-number'), 29);
      await click('.vtr-reset');
      assert.equal(await value('.vtr-number'), 518);
      await click('.vtr-explain summary');
      await q('.vtr-calc dl').waitFor();
      await layout();

      const other = lang === 'ar' ? 'en' : 'ar';
      await click('#head .lang summary');
      await click('#head .lang [data-locale=' + other + ']');
      await q('html[lang=' + other + '] .vtr-number').waitFor();
      const translated = new URL(page.url());
      assert.equal(translated.hash, '#range');
      assert.equal(translated.searchParams.get('lang'), other);
      assert.equal(translated.searchParams.get('spec'), code);
      assert.equal(await value('.vtr-number'), 518);
      await layout(other);
    },
  );
}
