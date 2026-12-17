const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { text: readText } = require('node:stream/consumers');
const { chromium } = require('playwright');

const base = process.env.DEMO_URL || 'http://127.0.0.1:4310/work/kern/';
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});
after(async () => browser?.close());

// Read the actual download and independently convert its UTC event to Munich time.
async function verifyEvent(file, date, time, minutes, name) {
  assert.equal(file.suggestedFilename(), 'Kern-' + date + '-' + time.replace(':', '') + '.ics');
  const data = (await readText(await file.createReadStream())).replace(/\r\n[ \t]/g, '');
  const event = data.match(/BEGIN:VEVENT\r\n([\s\S]*?)\r\nEND:VEVENT/);
  assert.ok(event, 'Export should contain a complete calendar event');
  const fields = Object.fromEntries(
    event[1].split('\r\n').map((line) => {
      const colon = line.indexOf(':');
      return [line.slice(0, colon), line.slice(colon + 1)];
    }),
  );
  const instant = (value) => {
    assert.match(value, /^\d{8}T\d{6}Z$/);
    return new Date(value.replace(/(....)(..)(..)T(..)(..)(..)Z/, '$1-$2-$3T$4:$5:$6Z'));
  };
  const start = instant(fields.DTSTART);
  const local = start.toLocaleString('sv-SE', {
    timeZone: 'Europe/Berlin',
    dateStyle: 'short',
    timeStyle: 'short',
  });
  assert.equal(local, date + ' ' + time);
  assert.equal(instant(fields.DTEND) - start, minutes * 60000);
  assert.ok(fields.SUMMARY.includes(name));
  assert.equal(fields.STATUS, 'TENTATIVE');
  assert.equal(fields.CLASS, 'PRIVATE');
  assert.match(data, /\r\nTRIGGER:-PT1H\r\n/);
}

for (const [lang, width, height, service, minutes] of [
  ['en', 1440, 900, 'stride', 60],
  ['de', 820, 1120, 'performance', 50],
  ['ar', 390, 844, 'follow', 20],
]) {
  test(
    lang + ' · ' + width + 'px · gallery, appointment, patient guide and movement lab',
    async (t) => {
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: 'reduce',
        timezoneId: 'America/Los_Angeles',
      });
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
        // Leaving a page can cancel its lazy image downloads.
        const reason = r.failure()?.errorText;
        if (reason !== 'net::ERR_ABORTED' || r.resourceType() !== 'image')
          errors.push(reason + ' ' + r.url());
      });
      const q = (selector) => page.locator(selector);
      const click = (selector) => q(selector).click();
      async function navigate(key) {
        const mobile = await q('.hamb').isVisible();
        if (mobile) await click('.hamb');
        await click((mobile ? '#menu' : '#site-nav') + ' nav a[href="#' + key + '"]');
        await q('html[data-page="' + key + '"] main h1').waitFor();
        assert.equal(new URL(page.url()).hash, '#' + key);
      }

      const url = new URL(base);
      url.searchParams.set('lang', lang);
      await page.goto(url.href);
      await q('.hero').waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await q('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const prefix = lang === 'ar' ? '' : 'portfolio/' + lang + '/';
      assert.equal(
        await q('.foot-end a').getAttribute('href'),
        'https://amerkallajo.github.io/' + prefix + 'case-studies/kern/',
      );
      const shot = () => q('.shot.current[aria-hidden="false"] img').getAttribute('src');
      await click('.pager .next');
      assert.equal(await shot(), 'images/serve.webp');
      await page.keyboard.press(lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
      assert.equal(await shot(), 'images/leap.webp');
      await click('.pager .prev');
      await page.keyboard.press(lang === 'ar' ? 'ArrowRight' : 'ArrowLeft');
      assert.equal(await shot(), 'images/run.webp');

      await navigate('care');
      await click('.choice[href="#' + service + '"]');
      assert.equal(new URL(page.url()).hash, '#' + service);
      await page.reload(); // Check the standalone service link as well as in-page navigation.
      await click('.service-lead a[href="#appointments/' + service + '"]');
      const selected = q('[data-k-service][aria-pressed="true"]');
      assert.equal(await selected.getAttribute('data-k-service'), service);
      const name = await selected.locator('span').first().textContent();
      await click('[data-k-week="1"]');
      const day = q('[data-k-day]:enabled[aria-pressed="false"]').last();
      const date = await day.getAttribute('data-k-day');
      const label = await day.getAttribute('aria-label');
      await day.click();
      if (await q('[data-k-period="1"]').isEnabled()) await click('[data-k-period="1"]');
      const slot = q('[data-k-time]').last();
      const time = await slot.getAttribute('data-k-time');
      await slot.click();
      const fragment = '#appointments/' + service + '/' + date + '/' + time;
      assert.equal(new URL(page.url()).hash, fragment);
      assert.ok((await q('.locale [data-locale]').first().getAttribute('href')).endsWith(fragment));
      await page.reload();
      assert.equal(await q('[data-k-day][aria-pressed=true]').getAttribute('data-k-day'), date);
      assert.equal(await q('[data-k-time][aria-pressed=true]').getAttribute('data-k-time'), time);
      await click('[data-k-action="review"]');
      const request = await q('.kc-text').textContent();
      for (const part of [name, label, time]) assert.ok(request.includes(part), part);
      const pending = page.waitForEvent('download');
      await click('[data-k-action="save"]');
      await verifyEvent(await pending, date, time, minutes, name);

      await page.goBack();
      await click('.bring a[href="#guide/' + service + '"]');
      assert.equal(await q('#type').inputValue(), service);
      await q('#pack label').first().click();
      assert.match(await q('#count').textContent(), /^1 \//);
      await q('.faq summary').first().click();
      await navigate('doctor');
      await page.goBack();
      assert.equal(await q('#type').inputValue(), service);
      assert.ok(await q('#pack input').first().isChecked());
      assert.ok(await q('.faq details[open] p').isVisible());
      await click('.reset');
      assert.equal(await q('#pack input:checked').count(), 0);
      assert.match(await q('#count').textContent(), /^0 \//);

      await navigate('lab');
      const play = q('.klab-play');
      const seek = q('.klab-seek');
      const paused = await play.getAttribute('aria-label');
      const initial = await seek.inputValue();
      await play.click();
      await page.waitForFunction(
        (value) => document.querySelector('.klab-seek').value !== value,
        initial,
      );
      assert.notEqual(await play.getAttribute('aria-label'), paused);
      const phase = q('.klab-step').first();
      await phase.click();
      assert.equal(await play.getAttribute('aria-label'), paused);
      assert.equal(await phase.getAttribute('aria-pressed'), 'true');
      assert.equal(await seek.inputValue(), '0');

      await click('.lab-after a[href="#stride"]');
      await click('.service-lead a[href="#appointments/stride"]');
      await selected.waitFor();
      const other = lang === 'ar' ? 'en' : 'ar';
      await click('.locale summary');
      await click('.locale [data-locale="' + other + '"]');
      await q('html[lang="' + other + '"] .kcal').waitFor();
      assert.equal(new URL(page.url()).hash, '#appointments/stride');
      assert.equal(await selected.getAttribute('data-k-service'), 'stride');
      assert.deepEqual(errors, []);
    },
  );
}
