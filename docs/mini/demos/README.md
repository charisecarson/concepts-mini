# Демо-страницы Mini

Три готовых примера сайтов-визиток для витрины продукта Mini. Персонажи, тексты, цены, реквизиты и организации вымышлены. Шрифты локальные (`assets/fonts`, лицензия OFL), внешних ресурсов нет. Фото — заглушки (`<img>` помечен комментарием). Плашка cookie в демо не показывается (демо встраиваются на основной сайт, где согласие уже получено).

| Демо | Тон | Сборка блоков | Типографика | Палитра |
|---|---|---|---|---|
| `calm/` | спокойный, «вы» | TOP-1 → HELP-2 → APP-1 → ABT-1 → FP-1 → CTA-1 → FTR-2 | Spectral + Manrope | тёплая бумага, шалфей, терракота |
| `expert/` | экспертный, «вы» | TOP-4 → HELP-3 → APP-2 → ABT-2 → FP-2 → FAQ-1 → CTA-2 → FTR-2 | Literata + Onest | холодный светлый, ночной синий, охра |
| `warm/` | тёплый, «ты» | TOP-3 → HELP-4 → APP-3 → ABT-1 → PRO-1 → FP-4 → CTA-3 → FTR-2 | Cormorant Garamond + Onest | персик, шалфей, сливовый, масляный |

## Что проверено
- Редактируемые элементы размечены `data-field`, повторяемые контейнеры — `data-repeat`.
- Первый экран (шапка + hero) помещается в `100svh` на `1280×720`, `1366×650`, `1440×900`, `375×667`, `360×640`, `390×844`.
- Типографика: `≤ 6` размеров шрифта (токены `--t1…--t6`), минимум `14 px`.
- На мобильном (`375 px`) нет горизонтальной прокрутки, работает выпадающее меню, в подвале стоит ссылка `Сайт сделан Greendiz`.

Единая проверка всех демо:
```bash
node docs/mini/tools/check-site.js --demo docs/mini/demos/calm/index.html docs/mini/demos/expert/index.html docs/mini/demos/warm/index.html
# или через Python Playwright (без npm install):
python3 docs/mini/tools/check_site.py --demo docs/mini/demos/calm/index.html docs/mini/demos/expert/index.html docs/mini/demos/warm/index.html
```
