/* Test harness: loads every pattern demo in desktop Chromium 1440x900
   and iPhone WebKit 390x844, captures screenshots while scrolling down
   (top, mid, bottom) and after scrolling back up (mid), and asserts the
   library standards:
   - no horizontal overflow
   - content not stuck invisible (a gated reveal element that stays at
     opacity 0 while on screen = FAIL)
   - replay: reveal elements re-hide after scrolling away and re-show
     on the way back down
   - reduced-motion: content fully visible with reduced motion emulated
   Usage: node tools/test.js [pattern-folder ...]   (default: all) */
const { chromium, webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PATTERNS = fs.readdirSync(path.join(ROOT, 'patterns')).filter(d =>
  fs.existsSync(path.join(ROOT, 'patterns', d, 'demo.html')));
const SHOTS = path.join(ROOT, 'tools', 'shots');
fs.mkdirSync(SHOTS, { recursive: true });

const want = process.argv.slice(2);
const targets = want.length ? PATTERNS.filter(p => want.includes(p)) : PATTERNS;

const GATED = '[data-reveal],[data-split],[data-stagger],[data-clip],[data-typewriter],[data-stats],[data-timeline]';

async function scrollTo(page, target, step) {
  await page.evaluate(async ({ target, step }) => {
    await new Promise((resolve) => {
      const max = document.documentElement.scrollHeight - innerHeight;
      let y = scrollY;
      const goal = target === 'max' ? max : Math.max(0, Math.min(max, target));
      if (Math.abs(goal - y) < 1) { scrollTo({ top: goal, behavior: 'instant' }); resolve(); return; }
      const dir = goal > y ? 1 : -1;
      const t = setInterval(() => {
        y += dir * step;
        if ((dir > 0 && y >= goal) || (dir < 0 && y <= goal)) {
          scrollTo({ top: goal, behavior: 'instant' }); clearInterval(t); resolve(); return;
        }
        scrollTo({ top: y, behavior: 'instant' });
      }, 80);
    });
  }, { target, step });
}

async function checkOverflow(page) {
  return page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

async function checkStuck(page) {
  return page.evaluate((sel) => {
    const bad = [];
    document.querySelectorAll(sel).forEach((el) => {
      const r = el.getBoundingClientRect();
      const vis = r.top < innerHeight * 0.9 && r.bottom > innerHeight * 0.1 && r.width > 0;
      if (vis && parseFloat(getComputedStyle(el).opacity) < 0.05) bad.push(el.tagName + '.' + el.className);
    });
    return bad;
  }, GATED);
}

async function runBrowser(browserType, vp, isMobile) {
  const args = browserType.name() === 'chromium' ? ['--no-sandbox'] : [];
  const browser = await browserType.launch({ headless: true, args });
  const results = [];

  // Reduced-motion context (same engine + viewport)
  const reduceCtx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    isMobile,
    hasTouch: isMobile,
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });

  for (const p of targets) {
    const tag = `${p}-${browserType.name()}-${vp.w}`;
    for (const f of fs.readdirSync(SHOTS)) {
      if (f.startsWith(tag + '-')) fs.unlinkSync(path.join(SHOTS, f));
    }
    const errors = [];
    const page = await reduceCtx.newPage();
    page.on('pageerror', (e) => errors.push('reduce pageerror: ' + e.message));
    let reduceStuck = null;
    try {
      await page.goto('file://' + path.join(ROOT, 'patterns', p, 'demo.html'), { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(700);
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      if (max > 0) await scrollTo(page, max * 0.45, vp.h * 0.7);
      await page.waitForTimeout(500);
      reduceStuck = await checkStuck(page);
    } catch (e) {
      errors.push('reduce: ' + e.message);
    }
    await page.close();

    const ctx = await browser.newContext({
      viewport: { width: vp.w, height: vp.h },
      isMobile,
      hasTouch: isMobile,
      deviceScaleFactor: 2,
    });
    const pg = await ctx.newPage();
    pg.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    pg.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    try {
      await pg.goto('file://' + path.join(ROOT, 'patterns', p, 'demo.html'), { waitUntil: 'load', timeout: 20000 });
      await pg.waitForTimeout(1600);
      await pg.screenshot({ path: path.join(SHOTS, tag + '-0-top.png') });

      // mid-way down
      const max = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      await scrollTo(pg, max * 0.45, vp.h * 0.3);
      await pg.waitForTimeout(1400);
      await pg.screenshot({ path: path.join(SHOTS, tag + '-1-mid-down.png') });
      const stuckMid = await checkStuck(pg);

      // bottom while scrolling down
      await scrollTo(pg, 'max', vp.h * 0.5);
      await pg.waitForTimeout(1200);
      await pg.screenshot({ path: path.join(SHOTS, tag + '-2-bottom.png') });
      const stuckBottom = await checkStuck(pg);
      const overflow = await checkOverflow(pg);

      // scroll back up to mid and capture
      await scrollTo(pg, max * 0.45, vp.h * 0.4);
      await pg.waitForTimeout(1400);
      await pg.screenshot({ path: path.join(SHOTS, tag + '-3-up.png') });
      const stuckUp = await checkStuck(pg);

      // back to top, then verify offscreen gated elements have lost .on
      await scrollTo(pg, 0, vp.h * 0.9);
      await pg.waitForTimeout(700);
      const reHidden = await pg.evaluate((sel) => {
        const below = [...document.querySelectorAll(sel)]
          .find((el) => el.getBoundingClientRect().top > innerHeight + 40);
        return below ? !below.classList.contains('on') : null;
      }, GATED);

      // re-enter and verify it shows again
      await scrollTo(pg, max * 0.45, vp.h * 0.5);
      await pg.waitForTimeout(1300);
      const reShown = await pg.evaluate((sel) => {
        const el = [...document.querySelectorAll(sel)]
          .find((e) => { const r = e.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > 20; });
        return el ? el.classList.contains('on') || getComputedStyle(el).opacity !== '0' : null;
      }, GATED);

      results.push({
        pattern: p,
        browser: browserType.name() + ' ' + vp.w,
        overflow,
        stuck: [...new Set([...(stuckMid || []), ...(stuckBottom || []), ...(stuckUp || [])])],
        reHidden,
        reShown,
        reduceStuck,
        errors,
      });
    } catch (e) {
      results.push({ pattern: p, browser: browserType.name() + ' ' + vp.w, error: e.message, reduceStuck, errors });
    }
    await pg.close();
    await ctx.close();
  }
  await reduceCtx.close();
  await browser.close();
  return results;
}

(async () => {
  const out = [];
  out.push(...await runBrowser(chromium, { w: 1440, h: 900 }, false));
  out.push(...await runBrowser(webkit, { w: 390, h: 844 }, true));

  const fails = [];
  for (const r of out) {
    const problems = [];
    if (r.error) problems.push('load: ' + r.error);
    if (r.overflow > 0) problems.push('h-overflow +' + r.overflow + 'px');
    if (r.stuck && r.stuck.length) problems.push('stuck invisible: ' + r.stuck.join(', '));
    if (r.reHidden === false) problems.push('no replay (class stays on)');
    if (r.reShown === false) problems.push('re-show failed');
    if (r.reduceStuck && r.reduceStuck.length) problems.push('reduced-motion hidden: ' + r.reduceStuck.join(', '));
    if (r.errors && r.errors.length) problems.push('js: ' + r.errors.slice(0, 2).join(' | '));
    if (problems.length) fails.push(`${r.pattern} [${r.browser}]: ${problems.join('; ')}`);
  }
  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'ALL PASS (' + out.length + ' runs)');
  fs.writeFileSync(path.join(__dirname, 'test-results.json'), JSON.stringify(out, null, 2));
})();
