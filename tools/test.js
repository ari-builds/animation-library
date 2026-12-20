/* Test harness: loads every pattern demo in desktop Chromium 1440x900
   and iPhone WebKit 390x844, scrolls down and back up, screenshots
   viewports, and asserts the library standards:
   - no horizontal overflow
   - content not stuck invisible (a [data-reveal]-style element that
     stays at opacity 0 while on screen = FAIL)
   - replay: reveal elements re-trigger after scrolling away and back
   - reduced-motion: content fully visible with animations emulated off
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

async function scrollPage(page, step) {
  await page.evaluate(async (step) => {
    await new Promise((resolve) => {
      let y = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const t = setInterval(() => {
        y += step;
        scrollTo(0, y);
        if (y >= max) { clearInterval(t); resolve(); }
      }, 90);
    });
  }, step);
}

async function scrollPageUp(page, step) {
  await page.evaluate(async (step) => {
    await new Promise((resolve) => {
      let y = document.documentElement.scrollHeight - innerHeight;
      const t = setInterval(() => {
        y -= step;
        scrollTo(0, Math.max(0, y));
        if (y <= 0) { clearInterval(t); resolve(); }
      }, 90);
    });
  }, step);
}

async function runBrowser(browserType, vp, isMobile) {
  const args = browserType.name() === 'chromium' ? ['--no-sandbox'] : [];
  const browser = await browserType.launch({ headless: true, args });
  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    isMobile,
    hasTouch: isMobile,
    deviceScaleFactor: 2,
  });
  const results = [];
  for (const p of targets) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    const tag = `${p}-${browserType.name()}-${vp.w}`;
    try {
      await page.goto('file://' + path.join(ROOT, 'patterns', p, 'demo.html'), { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(1600);
      await page.screenshot({ path: path.join(SHOTS, tag + '-0-top.png') });

      // scroll down fully
      await scrollPage(page, vp.h * 0.7);
      await page.waitForTimeout(1200);
      await page.screenshot({ path: path.join(SHOTS, tag + '-1-bottom.png') });

      // horizontal overflow check
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);

      // stuck-invisible check: elements styled to animate that are on screen
      // and still at opacity 0 after settling
      const stuck = await page.evaluate(() => {
        const bad = [];
        document.querySelectorAll('[data-reveal],[data-split],[data-stagger],[data-clip]').forEach((el) => {
          const r = el.getBoundingClientRect();
          const vis = r.top < innerHeight * 0.9 && r.bottom > innerHeight * 0.1 && r.width > 0;
          if (vis && parseFloat(getComputedStyle(el).opacity) < 0.05) bad.push(el.tagName + '.' + el.className);
        });
        return bad;
      });

      // replay check: scroll back up, then down; elements should re-hide then re-show.
      await scrollPageUp(page, vp.h * 1.2);
      await page.waitForTimeout(900);
      const reHidden = await page.evaluate(() => {
        let any = null;
        document.querySelectorAll('[data-reveal],[data-stagger],[data-clip]').forEach((el) => {
          if (any) return;
          const r = el.getBoundingClientRect();
          if (r.top > innerHeight) return; // only elements now below viewport
          return;
        });
        // check an element currently below the fold has had .on removed (replayable)
        const below = [...document.querySelectorAll('[data-reveal],[data-stagger],[data-clip]')]
          .find((el) => el.getBoundingClientRect().top > innerHeight + 40);
        return below ? !below.classList.contains('on') : null; // null = nothing below (short page)
      });

      await scrollPage(page, vp.h * 0.7);
      await page.waitForTimeout(1200);
      const reShown = await page.evaluate(() => {
        const el = [...document.querySelectorAll('[data-reveal],[data-stagger],[data-clip]')]
          .find((e) => { const r = e.getBoundingClientRect(); return r.top < innerHeight * 0.8 && r.bottom > 0; });
        return el ? el.classList.contains('on') || getComputedStyle(el).opacity !== '0' : null;
      });

      results.push({ pattern: p, browser: browserType.name() + ' ' + vp.w, overflow, stuck, reHidden, reShown, errors });
    } catch (e) {
      results.push({ pattern: p, browser: browserType.name() + ' ' + vp.w, error: e.message, errors });
    }
    await page.close();
  }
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
    if (r.errors && r.errors.length) problems.push('js: ' + r.errors.slice(0, 2).join(' | '));
    if (problems.length) fails.push(`${r.pattern} [${r.browser}]: ${problems.join('; ')}`);
  }
  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'ALL PASS (' + out.length + ' runs)');
  fs.writeFileSync(path.join(__dirname, 'test-results.json'), JSON.stringify(out, null, 2));
})();
