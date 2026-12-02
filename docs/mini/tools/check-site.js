#!/usr/bin/env node
// Единая проверка HTML-страниц Mini (демо, клиентские сайты, каркасы).
// Запуск:
//   node docs/mini/tools/check-site.js <файл.html> [...]
//   node docs/mini/tools/check-site.js --demo docs/mini/demos/calm/index.html
//   node docs/mini/tools/check-site.js --ref docs/mini/refs-a/top-1.html
//   node docs/mini/tools/check-site.js --demo --shots /tmp/shots docs/mini/demos/calm/index.html
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const VIEWPORTS = [
  [1280, 720, 0],
  [1366, 650, 0],
  [1440, 900, 0],
  [375, 667, 0],
  [360, 640, 24], // допуск +24px на сверхмалом экране (v0.4)
  [390, 844, 0],
];

const args = process.argv.slice(2);
let mode = 'client'; // client | demo | ref
let shotsDir = null;
const files = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--demo') mode = 'demo';
  else if (args[i] === '--ref') mode = 'ref';
  else if (args[i] === '--client') mode = 'client';
  else if (args[i] === '--shots' && args[i + 1]) shotsDir = args[++i];
  else files.push(args[i]);
}

if (!files.length) {
  console.error('Использование: node check-site.js [--demo|--client|--ref] [--shots <dir>] <файл.html> ...');
  process.exit(2);
}

function staticChecks(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  const issues = [];

  // 1. Запрещённые слова
  if (/пакет|лечу|излечу/i.test(html)) {
    issues.push('Найдено запрещённое слово (пакет / лечу / излечу)');
  }
  if (/гаранти(?:я|рую|руем)\s+результат/i.test(html)) {
    issues.push('Найдено обещание/гарантия результата');
  }

  // 2. Внешние ресурсы (скрипты, стили, шрифты, картинки, фреймы — но не исходящие ссылки <a href>)
  const resRe = /(?:src=|@import\s+|url\(|<link[^>]+href=)["']?(https?:\/\/[^\s"'<>)]+)/gi;
  const badRes = new Set();
  let rm;
  while ((rm = resRe.exec(html))) {
    if (!rm[1].startsWith('http://www.w3.org/2000/svg')) badRes.add(rm[1]);
  }
  if (badRes.size) {
    issues.push(`Внешние ресурсы: ${[...badRes].join(', ')}`);
  }

  // 3. Проверка локальных шрифтов
  const fontRe = /url\(([^)]+\.woff2)\)/gi;
  let m;
  while ((m = fontRe.exec(html))) {
    const rel = m[1].replace(/['"]/g, '');
    const abs = path.resolve(path.dirname(filePath), rel);
    if (!fs.existsSync(abs)) {
      issues.push(`Не найден шрифт: ${rel}`);
    }
  }

  // 4. Ссылка Greendiz и cookie-плашка (для полноценных страниц)
  if (mode !== 'ref') {
    if (!html.includes('https://psy.greendiz.ru')) {
      issues.push('Нет ссылки https://psy.greendiz.ru в подвале');
    }
    const hasCookie = /class="[^"]*\bcookie\b/i.test(html) || /aria-label="[^"]*cookie/i.test(html);
    if (mode === 'demo' && hasCookie) {
      issues.push('В демо найдена плашка cookie (по правилам v0.4 в демо её быть не должно)');
    }
    if (mode === 'client' && !hasCookie) {
      issues.push('В клиентском сайте нет плашки cookie');
    }
  }

  return issues;
}

(async () => {
  const browser = await chromium.launch();
  let failed = 0;

  if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

  for (const f of files) {
    const abs = path.resolve(f);
    const issues = staticChecks(abs);
    const isTopRef = mode === 'ref' && /\/top-\d+\.html$/i.test(abs.replace(/\\/g, '/'));
    const hashes = isTopRef ? ['#typ', '#max'] : [''];

    // 1. Первый экран + горизонтальный скролл
    if (mode !== 'ref' || isTopRef) {
      for (const hash of hashes) {
        for (const [w, h, tol] of VIEWPORTS) {
          const page = await browser.newPage({ viewport: { width: w, height: h } });
          await page.goto('file://' + abs + hash);
          await page.waitForTimeout(150);
          const res = await page.evaluate((selHash) => {
            const root = selHash ? document.querySelector(selHash) : document;
            const blk = root ? root.querySelector('.blk-top') : null;
            const hero = root ? root.querySelector('.hero, header + main > section:first-child') : null;
            let bottom = null;
            if (blk) bottom = blk.getBoundingClientRect().height;
            else if (hero) bottom = hero.getBoundingClientRect().bottom + scrollY;
            const overflow = document.documentElement.scrollWidth > window.innerWidth;
            return { bottom, overflow, sw: document.documentElement.scrollWidth, iw: window.innerWidth };
          }, hash);

          if (res.bottom === null) {
            issues.push(`Не найден блок первого экрана (.hero / .blk-top) для ${hash || 'page'}`);
          } else if (res.bottom > h + tol) {
            issues.push(`Hero ${hash || ''} ${w}x${h}: ${Math.round(res.bottom)}px (> ${h + tol}px)`);
          }
          if (res.overflow) {
            issues.push(`Горизонтальный скролл ${hash || ''} ${w}x${h}: ${res.sw} > ${res.iw}`);
          }
          await page.close();
        }
      }
    }

    // 2. Типографика + мобильное меню + опциональные скриншоты
    for (const w of [1280, 375]) {
      const page = await browser.newPage({ viewport: { width: w, height: 800 } });
      await page.goto('file://' + abs + (mode === 'ref' ? '#typ' : ''));
      await page.waitForTimeout(150);

      const info = await page.evaluate(() => {
        const set = new Set();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          if (!n.nodeValue.trim()) continue;
          const e = n.parentElement;
          if (!e || e.closest('script,style,svg')) continue;
          const cs = getComputedStyle(e);
          const r = e.getBoundingClientRect();
          if (cs.display === 'none' || cs.visibility === 'hidden' || !r.width || !r.height) continue;
          set.add(Math.round(parseFloat(cs.fontSize) * 10) / 10);
        }
        const sizes = [...set].sort((a, b) => a - b);
        const overflow = document.documentElement.scrollWidth > window.innerWidth;

        // Проверка видимости навигации на мобильном
        const navs = [...document.querySelectorAll('header nav, header details, .blk-top__menu')];
        const hasVisibleNav = navs.some((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
        });

        return { sizes, overflow, hasVisibleNav };
      });

      if (info.sizes.length > 6 || (info.sizes.length && info.sizes[0] < 14)) {
        issues.push(`Типографика ${w}px: ${info.sizes.length} размеров [${info.sizes.join(', ')}]`);
      }
      if (info.overflow) {
        issues.push(`Горизонтальный скролл на ${w}px`);
      }
      if (mode !== 'ref' && w === 375 && !info.hasVisibleNav) {
        issues.push('На 375px нет видимого мобильного меню в шапке');
      }

      if (shotsDir) {
        const base = path.basename(path.dirname(abs)) + '-' + path.basename(abs, '.html');
        await page.screenshot({ path: path.join(shotsDir, `${base}-${w}.png`), fullPage: true });
      }
      await page.close();
    }

    if (issues.length) {
      failed++;
      console.log(`FAIL ${f}`);
      for (const item of issues) console.log(`  - ${item}`);
    } else {
      console.log(`OK   ${f}`);
    }
  }

  await browser.close();
  process.exit(failed ? 1 : 0);
})();
