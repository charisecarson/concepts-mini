// Проверка правила «первый экран ≤ 1 экран». Запуск: node check-hero.js <файл.html> ...
// Нужен Playwright. Для референсов блока TOP измеряется высота .blk-top, для страниц — нижняя граница .hero.
const { chromium } = require('playwright');
const path = require('path');
const VIEWPORTS = [[1280, 720], [1366, 650], [1440, 900], [375, 667], [360, 640], [390, 844]];
(async () => {
  const files = process.argv.slice(2);
  if (!files.length) { console.error('Укажите HTML-файлы'); process.exit(2); }
  const browser = await chromium.launch();
  let bad = 0;
  for (const f of files) {
    const line = [];
    for (const [w, h] of VIEWPORTS) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto('file://' + path.resolve(f));
      await page.waitForTimeout(250);
      const bottom = await page.evaluate(() => {
        const blk = document.querySelector('.blk-top');
        if (blk) return blk.getBoundingClientRect().height;
        const hero = document.querySelector('.hero');
        return hero.getBoundingClientRect().bottom + scrollY;
      });
      const ok = bottom <= h;
      if (!ok) bad++;
      line.push(`${w}x${h}: ${Math.round(bottom)}${ok ? ' OK' : ' +' + Math.round(bottom - h)}`);
      await page.close();
    }
    console.log(f + '\n   ' + line.join('\n   '));
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
