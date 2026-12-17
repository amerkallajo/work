const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const base = process.env.DEMO_URL || 'http://127.0.0.1:4211/';

test('a multilingual visit from the gallery to a saved itinerary and back', async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    for (const [lang, width] of [
      ['en', 1440],
      ['de', 820],
      ['ar', 360],
    ]) {
      const p = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce' });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      p.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      });
      p.setDefaultTimeout(14000);
      const q = (s) => p.locator(s);
      const act = (k) => q('#stay-planner [data-plan="' + k + '"]');
      const amount = async () =>
        Number((await q('.sp-total dl div:last-child dd').innerText()).replace(/\D/g, ''));
      const step = async (...items) => {
        for (const k of items) await act(k).click();
      };
      const menu = async (k) => {
        await q('.opener').click();
        await q('#directory [href="#' + k + '"]').click();
        await q('.chapter-' + k).waitFor();
      };
      await p.goto(base + '?lang=' + lang);
      await q('.hero').waitFor();
      assert.equal(await q('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr');
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      const prefix = lang === 'ar' ? '/' : '/portfolio/' + lang + '/';
      assert.equal(
        await q('#foot .byline a').getAttribute('href'),
        'https://amerkallajo.github.io' + prefix + 'case-studies/cima-lera/',
      );
      await q('.hero [data-step="1"]').click();
      await q('.hero [data-photo="pine"]').waitFor();
      await q('.hero [data-scroll]').click();
      await q('.cinema [data-gallery="lounge"]').click();
      await p.keyboard.press(lang === 'ar' ? 'ArrowLeft' : 'ArrowRight');
      await q('#album [data-photo="close"]').waitFor();
      await p.keyboard.press('Escape');
      await q('[data-suite="2"]').click();
      await q('#room-display a[href="#loft"]').click();
      await q('.layout img[src$="loft-plan.svg"]').waitFor();
      await q('.layout [data-room="2"]').click();
      await step('plus', 'plus', 'search');
      assert.equal(await q('.sp-room:enabled').count(), 1);
      await step('room-2');
      for (const id of [0, 1]) await q('#stay-planner input[data-extra="' + id + '"]').check();
      assert.equal(await amount(), 1825);
      await step('save');
      const wait = p.waitForEvent('download');
      await step('calendar');
      const file = await wait;
      assert.match(file.suggestedFilename(), /\.ics$/);
      assert.equal(await file.failure(), null);
      await step('close');
      const next = lang === 'en' ? 'ar' : 'en';
      await q('.lang summary').click();
      await q('[data-lang="' + next + '"]').click();
      await q('html[lang="' + next + '"] .chapter-loft').waitFor();
      await q('.reserve').click();
      await step('revise');
      assert.equal(await amount(), 1825);
      await step('save', 'remove', 'delete', 'next');
      await q('#stay-planner [data-date$="-25"]').click();
      await q('#stay-planner [data-date$="-27"]').click();
      await step('plus', 'plus', 'search');
      assert.equal(await q('.sp-room:enabled').count(), 0);
      assert.ok(await act('alternative-2').isVisible());
      await step('edit', 'minus', 'minus', 'search', 'room-0');
      assert.equal(await amount(), 560);
      await step('close');
      await menu('dining');
      await q('[data-meal="1"]').click();
      assert.equal(await q('#menu-display .item-aside').count(), 4);
      await menu('valley');
      await q('.valley-pin[data-walk="3"]').click();
      assert.equal(await q('.valley-choice[data-walk="3"]').getAttribute('aria-pressed'), 'true');
      await q('.questions summary').first().click();
      assert.equal(await q('.questions details[open]').count(), 1);
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await browser.close();
  }
});
