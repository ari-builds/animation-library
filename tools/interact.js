/* Interaction tests: real clicks, keys, pointers and scroll positions
   for the interactive patterns in desktop Chromium 1440x900 and iPhone
   WebKit 390x844. Writes tools/interact-results.json.
   Usage: node tools/interact.js */
const { chromium, webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const results = [];

function url(p) { return 'file://' + path.join(ROOT, 'patterns', p, 'demo.html'); }
function ok(cond, msg) { if (!cond) throw new Error(msg); }
async function center(page, selector) {
  await page.locator(selector).first().evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
}

async function suite(browserType, vp, isMobile) {
  const browser = await browserType.launch({
    headless: true,
    args: browserType.name() === 'chromium' ? ['--no-sandbox'] : [],
  });
  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    isMobile,
    hasTouch: isMobile,
    deviceScaleFactor: 1,
  });
  const label = browserType.name() + ' ' + vp.w;
  const desktop = browserType.name() === 'chromium';

  async function test(pattern, name, fn) {
    const page = await ctx.newPage();
    try {
      await fn(page);
      results.push({ pattern, browser: label, test: name, pass: true });
    } catch (e) {
      results.push({ pattern, browser: label, test: name, pass: false, error: e.message });
    }
    await page.close();
  }

  await test('accordion', 'click opens and closes with aria state', async (page) => {
    await page.goto(url('accordion'), { waitUntil: 'load' });
    const btn = page.locator('.a-acc-item').nth(1).locator('.a-acc-btn');
    const item = page.locator('.a-acc-item').nth(1);
    ok((await btn.getAttribute('aria-expanded')) === 'false', 'second item should start closed');
    await btn.click();
    await page.waitForTimeout(750);
    ok((await btn.getAttribute('aria-expanded')) === 'true', 'aria-expanded not true after click');
    ok(await item.evaluate(el => el.classList.contains('open')), 'item missing open class');
    const h = await item.locator('.a-acc-panel').evaluate(el => el.getBoundingClientRect().height);
    ok(h > 20, 'panel height did not grow: ' + h);
    await btn.click();
    await page.waitForTimeout(750);
    ok((await btn.getAttribute('aria-expanded')) === 'false', 'did not close');
  });

  await test('pill-tabs', 'click and arrow keys switch panels', async (page) => {
    await page.goto(url('pill-tabs'), { waitUntil: 'load' });
    const btns = page.locator('.a-tabs-btn');
    await btns.nth(1).click();
    await page.waitForTimeout(550);
    ok((await btns.nth(1).getAttribute('aria-selected')) === 'true', 'second tab not selected');
    const panels = page.locator('.a-tab-panel');
    ok(!(await panels.nth(1).getAttribute('hidden')), 'second panel still hidden');
    ok((await panels.nth(0).getAttribute('hidden')) !== null, 'first panel not hidden');
    await btns.nth(1).press('ArrowRight');
    ok((await btns.nth(2).getAttribute('aria-selected')) === 'true', 'ArrowRight did not select third tab');
    ok(await btns.nth(2).evaluate(el => document.activeElement === el), 'focus did not follow arrow key');
  });

  await test('before-after', 'pointer and keyboard update slider value', async (page) => {
    await page.goto(url('before-after'), { waitUntil: 'load' });
    const root = page.locator('[data-ba]');
    const handle = page.locator('.a-ba-handle');
    const box = await root.boundingBox();
    if (desktop) {
      await page.mouse.click(box.x + box.width * 0.25, box.y + box.height / 2);
      const v = parseInt(await handle.getAttribute('aria-valuenow'), 10);
      ok(Math.abs(v - 25) <= 3, 'click at 25% gave ' + v);
    }
    await handle.focus();
    await handle.press('End');
    ok((await handle.getAttribute('aria-valuenow')) === '100', 'End key did not go to 100');
    await handle.press('Home');
    ok((await handle.getAttribute('aria-valuenow')) === '0', 'Home key did not go to 0');
    await handle.press('ArrowRight');
    await handle.press('ArrowRight');
    ok((await handle.getAttribute('aria-valuenow')) === '4', 'ArrowRight x2 did not reach 4');
  });

  await test('sticky-cta-bar', 'dock appears past 70% and hides at quote form', async (page) => {
    await page.goto(url('sticky-cta-bar'), { waitUntil: 'load' });
    await page.waitForTimeout(250);
    ok(!(await page.locator('[data-dock]').evaluate(el => el.classList.contains('show'))), 'dock visible at top');
    await page.evaluate(() => scrollTo({ top: innerHeight * 0.9, behavior: 'instant' }));
    await page.waitForTimeout(350);
    ok(await page.locator('[data-dock]').evaluate(el => el.classList.contains('show')), 'dock did not show past threshold');
    await page.evaluate(() => document.querySelector('#quote').scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(350);
    ok(!(await page.locator('[data-dock]').evaluate(el => el.classList.contains('show'))), 'dock stayed visible over quote form');
  });

  await test('nav-scroll-state', 'header solid on scroll and menu opens/closes', async (page) => {
    await page.goto(url('nav-scroll-state'), { waitUntil: 'load' });
    ok(!(await page.locator('[data-nav]').evaluate(el => el.classList.contains('solid'))), 'nav solid at top');
    await page.evaluate(() => scrollTo({ top: 200, behavior: 'instant' }));
    await page.waitForTimeout(250);
    ok(await page.locator('[data-nav]').evaluate(el => el.classList.contains('solid')), 'nav not solid after scroll');
    if (isMobile) {
      const burger = page.locator('.a-nav-burger');
      await burger.click();
      await page.waitForTimeout(400);
      ok((await burger.getAttribute('aria-expanded')) === 'true', 'burger aria-expanded not true');
      ok(await page.locator('[data-nav-menu]').evaluate(el => el.classList.contains('open')), 'menu not open');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(400);
      ok((await burger.getAttribute('aria-expanded')) === 'false', 'Escape did not close menu');
      ok(await burger.evaluate(el => document.activeElement === el), 'focus not returned to burger');
    }
  });

  await test('page-loader', 'loader clears itself and replay works', async (page) => {
    await page.goto(url('page-loader'), { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2800);
    ok((await page.locator('[data-loader]').count()) === 0, 'loader still in DOM after 2.8s');
    ok(!(await page.evaluate(() => document.body.classList.contains('a-loader-locked'))), 'scroll still locked');
    await page.locator('[data-loader-replay]').click();
    await page.waitForTimeout(200);
    ok((await page.locator('[data-loader]').count()) === 1, 'replay did not mount loader');
    await page.waitForTimeout(2600);
    ok((await page.locator('[data-loader]').count()) === 0, 'replayed loader did not clear');
  });

  if (desktop) {
    await test('cursor-follower', 'dot, ring and active state follow the pointer', async (page) => {
      await page.goto(url('cursor-follower'), { waitUntil: 'load' });
      await page.mouse.move(300, 300);
      await page.waitForTimeout(400);
      ok((await page.locator('.a-cursor-dot').count()) === 1, 'cursor dot not created');
      ok((await page.locator('.a-cursor-ring').count()) === 1, 'cursor ring not created');
      ok(await page.evaluate(() => document.documentElement.classList.contains('a-cursor-on')), 'a-cursor-on missing');
      const btn = page.locator('.cursor-row button').first();
      await center(page, '.cursor-row button');
      const box = await btn.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(150);
      await page.mouse.move(box.x + box.width / 2 + 2, box.y + box.height / 2 + 1);
      await page.waitForFunction(() => document.documentElement.classList.contains('a-cursor-active'), null, { timeout: 2000 })
        .catch(async () => {
          const info = await page.evaluate(([x, y]) => {
            const el = document.elementFromPoint(x, y);
            return { cls: document.documentElement.className, at: el ? el.tagName + '.' + el.className : null, scrollY: scrollY, x, y };
          }, [box.x + box.width / 2 + 2, box.y + box.height / 2 + 1]);
          throw new Error('active state missing over button ' + JSON.stringify({ box, info }));
        });
      await page.waitForTimeout(300);
      const t = await page.locator('.a-cursor-ring').evaluate(el => getComputedStyle(el).transform);
      ok(t !== 'none' && t !== 'matrix(1, 0, 0, 1, -100, -100)', 'ring did not move: ' + t);
    });
  } else {
    await test('cursor-follower', 'disabled on touch devices', async (page) => {
      await page.goto(url('cursor-follower'), { waitUntil: 'load' });
      await page.waitForTimeout(400);
      ok((await page.locator('.a-cursor-dot, .a-cursor-ring').count()) === 0, 'cursor elements created on touch');
    });
  }

  await test('slider-carousel', 'next/prev scroll the snap track and update progress', async (page) => {
    await page.goto(url('slider-carousel'), { waitUntil: 'load' });
    await center(page, '[data-carousel]');
    await page.waitForTimeout(500);
    const track = page.locator('.a-carousel-track');
    const next = page.locator('[data-carousel-next]');
    if (await next.isVisible()) {
      await next.click();
      await page.waitForTimeout(1000);
      const x1 = await track.evaluate(el => el.scrollLeft);
      ok(x1 > 20, 'next did not scroll track: ' + x1);
      const p1 = await page.locator('.a-carousel-progress span').evaluate(el => el.style.transform);
      const sc1 = parseFloat((p1.match(/scaleX\(([^)]+)\)/) || [0, '0'])[1]);
      ok(sc1 > 0.05, 'progress bar did not grow: ' + p1);
      await page.locator('[data-carousel-prev]').click();
      await page.waitForTimeout(1000);
      const x2 = await track.evaluate(el => el.scrollLeft);
      ok(x2 < x1, 'prev did not scroll back: ' + x1 + ' -> ' + x2);
      const p2 = await page.locator('.a-carousel-progress span').evaluate(el => el.style.transform);
      const sc2 = parseFloat((p2.match(/scaleX\(([^)]+)\)/) || [0, '0'])[1]);
      ok(sc2 < sc1, 'progress bar did not shrink on prev: ' + p1 + ' -> ' + p2);
    }
  });

  await test('press-states', 'click updates the status line', async (page) => {
    await page.goto(url('press-states'), { waitUntil: 'load' });
    await page.locator('[data-press-demo]').first().click();
    const txt = await page.locator('[data-press-status]').textContent();
    ok(txt.includes('Pressed:'), 'status did not update: ' + txt);
    await page.locator('[data-press-demo]').first().click();
    await page.waitForTimeout(350);
    ok((await page.locator('[data-press-status]').textContent()).includes('Book a survey'), 'status missing label');
  });

  if (desktop) {
    await test('image-zoom-hover', 'hovering a card scales its image', async (page) => {
      await page.goto(url('image-zoom-hover'), { waitUntil: 'load' });
      const card = page.locator('.a-zoom-card').first();
      await center(page, '.a-zoom-card');
      await page.waitForTimeout(300);
      await card.hover();
      await page.waitForTimeout(1600);
      const m = await card.locator('img').evaluate(el => getComputedStyle(el).transform);
      const match = m.match(/matrix\(([^,]+),/);
      ok(match && parseFloat(match[1]) > 1.04, 'image did not zoom on hover: ' + m);
    });

    await test('tilt-card', 'pointer move tilts and leaving resets', async (page) => {
      await page.goto(url('tilt-card'), { waitUntil: 'load' });
      const card = page.locator('.a-tilt-card').first();
      await center(page, '.a-tilt-card');
      await page.waitForTimeout(300);
      const box = await card.boundingBox();
      await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2);
      await page.waitForTimeout(200);
      const ry = await card.evaluate(el => el.style.getPropertyValue('--ry'));
      const rx = await card.evaluate(el => el.style.getPropertyValue('--rx'));
      ok(ry && ry !== '0deg', '--ry not set: ' + ry);
      ok(rx && rx !== '0deg', '--rx not set: ' + rx);
      ok(await card.evaluate(el => el.classList.contains('is-tilting')), 'is-tilting missing');
      await page.mouse.move(box.x - 40, box.y - 40);
      await page.waitForTimeout(200);
      ok((await card.evaluate(el => el.style.getPropertyValue('--ry'))) === '0deg', 'tilt did not reset on leave');
    });

    await test('count-up', 'stats count to their data-count values', async (page) => {
      await page.goto(url('count-up'), { waitUntil: 'load' });
      await center(page, '[data-count]');
      await page.waitForTimeout(2400);
      const vals = await page.evaluate(() => [...document.querySelectorAll('[data-count]')].map(el => el.textContent.trim()));
      ok(vals.includes('86') && vals.includes('7') && vals.includes('412') && vals.includes('4.9'), 'values: ' + vals.join('|'));
    });

    await test('typewriter-reveal', 'types characters to visible and shows caret', async (page) => {
      await page.goto(url('typewriter-reveal'), { waitUntil: 'load' });
      await center(page, '.tw-heading');
      await page.waitForTimeout(2600);
      const op = await page.locator('.tw-heading .a-tw-ch').first().evaluate(el => parseFloat(getComputedStyle(el).opacity));
      ok(op > 0.95, 'first char opacity: ' + op);
      ok((await page.locator('.tw-heading .a-tw-caret').count()) === 1, 'caret missing');
    });

    await test('stat-bars', 'bars grow to full width after entering view', async (page) => {
      await page.goto(url('stat-bars'), { waitUntil: 'load' });
      await center(page, '.stats-card');
      await page.waitForTimeout(2100);
      const on = await page.locator('[data-stats]').evaluate(el => el.classList.contains('on'));
      ok(on, 'stats missing .on');
      const m = await page.locator('.a-stat-fill').first().evaluate(el => getComputedStyle(el).transform);
      const match = m.match(/matrix\(([^,]+),/);
      ok(match && parseFloat(match[1]) > 0.9, 'fill not grown: ' + m);
    });

    await test('timeline-line-draw', 'timeline gets .on and line fill scales', async (page) => {
      await page.goto(url('timeline-line-draw'), { waitUntil: 'load' });
      await center(page, '[data-timeline]');
      await page.waitForTimeout(1700);
      ok(await page.locator('[data-timeline]').evaluate(el => el.classList.contains('on')), 'timeline missing .on');
      const s = await page.locator('[data-timeline]').evaluate(el => getComputedStyle(el, '::after').transform);
      ok(s !== 'none', 'line fill transform missing: ' + s);
    });

    await test('scroll-progress', 'progress bar tracks scroll', async (page) => {
      await page.goto(url('scroll-progress'), { waitUntil: 'load' });
      await page.waitForTimeout(300);
      const before = await page.evaluate(() => {
        const els = [...document.querySelectorAll('body *')].filter(el => {
          const cs = getComputedStyle(el); return cs.position === 'fixed' && parseFloat(cs.height) <= 8;
        });
        return els[0] ? getComputedStyle(els[0].firstElementChild || els[0]).transform : null;
      });
      await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight * 0.5, behavior: 'instant' }));
      await page.waitForTimeout(400);
      const afterT = await page.evaluate(() => {
        const els = [...document.querySelectorAll('body *')].filter(el => {
          const cs = getComputedStyle(el); return cs.position === 'fixed' && parseFloat(cs.height) <= 8;
        });
        return els[0] ? getComputedStyle(els[0].firstElementChild || els[0]).transform : null;
      });
      ok(before !== null && afterT !== null && before !== afterT, 'progress transform unchanged: ' + before + ' -> ' + afterT);
    });

    await test('parallax-drift', 'layer transform changes with scroll', async (page) => {
      await page.goto(url('parallax-drift'), { waitUntil: 'load' });
      const el = page.locator('[data-parallax]').first();
      await center(page, '[data-parallax]');
      await page.waitForTimeout(400);
      const t1 = await el.evaluate(e => e.style.transform || getComputedStyle(e).transform);
      await page.evaluate(() => scrollBy({ top: 500, behavior: 'instant' }));
      await page.waitForTimeout(400);
      const t2 = await el.evaluate(e => e.style.transform || getComputedStyle(e).transform);
      ok(t1 !== t2, 'parallax transform did not change: ' + t1 + ' -> ' + t2);
    });
  }

  await browser.close();
}

(async () => {
  await suite(chromium, { w: 1440, h: 900 }, false);
  await suite(webkit, { w: 390, h: 844 }, true);
  const fails = results.filter(r => !r.pass);
  console.log((fails.length ? 'FAIL\n' + fails.map(f => `${f.pattern} [${f.browser}] ${f.test}: ${f.error}`).join('\n') : 'ALL PASS')
    + ' (' + results.length + ' checks)');
  fs.writeFileSync(path.join(__dirname, 'interact-results.json'), JSON.stringify(results, null, 2));
})();
