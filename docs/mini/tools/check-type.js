// Проверка типографики: не больше 6 различных размеров шрифта на странице, минимум 14px.
// Размеры берутся из computed style видимых текстов на 1280 и на 375 (по каждой ширине отдельно).
// Запуск: node check-type.js <файл.html> ...   (нужен Playwright)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const files = process.argv.slice(2);
  if (!files.length) { console.error('Укажите HTML-файлы'); process.exit(2); }
  const browser = await chromium.launch();
  let bad = 0;
  for (const f of files) {
    const line = [];
    for (const w of [1280, 375]) {
      const page = await browser.newPage({ viewport: { width: w, height: 800 } });
      await page.goto('file://' + path.resolve(f));
      await page.waitForTimeout(150);
      const sizes = await page.evaluate(() => {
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
        return [...set].sort((a, b) => a - b);
      });
      const ok = sizes.length <= 6 && sizes[0] >= 14;
      if (!ok) bad++;
      line.push(`${w}: ${sizes.length} размеров [${sizes.join(', ')}] ${ok ? 'OK' : 'ПРЕВЫШЕНИЕ'}`);
      await page.close();
    }
    console.log(f + '\n   ' + line.join('\n   '));
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
