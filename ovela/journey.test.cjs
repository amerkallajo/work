const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { text: readText } = require('node:stream/consumers');
const { chromium } = require('playwright');

const base = process.env.DEMO_URL || 'http://127.0.0.1:4210/work/ovela/';
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});
after(async () => browser?.close());

for (const [lang, width, height] of [
  ['en', 1440, 900],
  ['de', 820, 1120],
  ['ar', 390, 844],
]) {
  test(`${lang} · ${width}px · compare, prepare, download and explore`, async (t) => {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    t.after(() => page.close());
    page.setDefaultTimeout(16000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
    });
    page.on('requestfailed', (r) => {
      // Navigation can cancel lazy images belonging to the previous route.
      const reason = r.failure()?.errorText;
      if (reason !== 'net::ERR_ABORTED' || r.resourceType() !== 'image')
        errors.push(reason + ' ' + r.url());
    });
    const q = (s) => page.locator(s);
    const click = (s) => q(s).click();
    const visit = (action) => click(`#ov-visit [data-ov="${action}"]`);
    const input = (group, value) => q(`#ov-visit input[name="ov-${group}"][value="${value}"]`);
    async function navigate(key) {
      const mobile = await q('.hamburger').isVisible();
      if (mobile) await click('.hamburger');
      await click(`${mobile ? '#nav-sheet nav' : '.full-nav'} a[href="#${key}"]`);
      await page.waitForURL((url) => url.hash === '#' + key);
    }

    const url = new URL(base);
    url.searchParams.set('lang', lang);
    url.hash = 'care';
    await page.goto(url.href);
    await q('[data-compare]').waitFor();
    assert.equal(await q('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    await click('[data-layer="2"]');
    await q('#model canvas').waitFor({ state: 'attached' });
    assert.ok(await q('#layer-2').isVisible());
    await click('[data-rotate="30"]');

    await click('[data-compare]');
    const selects = q('#compare select');
    await selects.last().selectOption('repair');
    assert.notEqual(await selects.first().inputValue(), await selects.last().inputValue());
    await click('#results [href="#repair"]');
    await q('.tone-repair').waitFor();
    await click('#head [data-plan]');
    assert.ok(await input('service', 'repair').isChecked());
    await visit('next');
    await input('common', 2).check();
    await visit('next');
    const original = await q('.ov-message').innerText();
    await input('day', 3).check();
    const chosenDay = await q('.ov-message').innerText();
    assert.notEqual(chosenDay, original);
    await input('time', 2).check();
    const request = await q('.ov-message').innerText();
    assert.notEqual(request, chosenDay);
    await visit('next');
    const questions = await q('.ov-take li').allInnerTexts();
    assert.equal(questions.length, 3);
    await input('covered', 0).check();
    const pending = page.waitForEvent('download');
    await visit('file');
    const file = await pending;
    assert.equal(file.suggestedFilename(), `Ovela-${lang}.txt`);
    const text = await readText(await file.createReadStream());
    assert.ok(text.includes(request));
    for (const [i, question] of questions.entries())
      assert.ok(text.includes((i ? '□' : '☑') + '  ' + question));
    await visit('close');

    await navigate('faq');
    const visible = q('[data-q]:visible');
    const total = await visible.count();
    await click('[data-filter="1"]');
    const filtered = await visible.count();
    assert.ok(filtered > 0 && filtered < total);
    const query = (await visible.first().locator('summary').innerText()).trim();
    await q('#find').fill(query);
    assert.equal(await visible.count(), 1);
    await visible.first().locator('summary').click();
    await navigate('studio');
    await click('.walls .btn[data-photo]');
    assert.equal(await q('#photos .play').getAttribute('data-playing'), 'false');
    await page.keyboard.press(lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
    assert.equal(await q('#photos [data-slide="1"]').getAttribute('aria-pressed'), 'true');
    await page.keyboard.press('Escape');
    await page.goBack();
    await q('#find').waitFor();
    assert.equal(await q('#find').inputValue(), query);
    assert.equal(await q('[data-q][open]').count(), 1);
    await q('#find').fill('zz-no-match-991');
    assert.equal(await visible.count(), 0);
    await click('[data-reset]');
    assert.equal(await visible.count(), total);

    const other = lang === 'ar' ? 'en' : 'ar';
    await click('.lang summary');
    await click(`#head [data-lang="${other}"]`);
    await q(`html[lang="${other}"] #find`).waitFor();
    assert.equal(new URL(page.url()).hash, '#faq');
    assert.deepEqual(errors, []);
  });
}
