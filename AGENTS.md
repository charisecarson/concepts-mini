# Инструкции для ИИ-агентов (Claude, GPT/Codex, Gemini и др.)

Проект: каталог контентных блоков («конструктор») и демо-сайтов для продукта Mini («Онлайн-визитка» для психологов, 19 900 ₽). Все материалы лежат в `docs/mini/`.

## Что где
- `docs/mini/block-catalog.md` — каталог блоков и вариантов, лимиты, сочетаемость, сборки (главный документ).
- `docs/mini/refs-a`, `refs-b`, `refs-c` — HTML-референсы вариантов блоков; вход `docs/mini/refs-index.html`, описание `docs/mini/refs-README.md`.
- `docs/mini/demos/` — три демо-сайта (`calm`, `expert`, `warm`), шрифты в `demos/assets/fonts`.
- `docs/mini/prompts/` — готовые промпты для задач (`new-demo`, `improve-demo`, `edit-builder`, `add-builder-element`, `client-build`, `client-intake`, `build-from-reference`) и общие правила `_rules.md`.
- `docs/mini/tools/` — скрипты проверок (первый экран, типографика).

## Обязательно прочитать перед работой
`docs/mini/prompts/_rules.md` (жёсткие правила, критерии качества, git) и затем нужный промпт из `docs/mini/prompts/`.

## Запреты
- Папку `concepts/` в корне репозитория и другие репозитории не читать.
- Слово «пакет» в текстах сайта не использовать, только «тариф».
- Не писать юридические нормы как факт: всё юридическое помечать «проверить».

## Проверки (нужны Node 18+ и Playwright)
```bash
cd docs/mini/tools && npm install && npx playwright install chromium
node check-hero.js ../demos/calm/index.html     # первый экран ≤ 100svh
node check-type.js ../demos/calm/index.html     # ≤ 6 размеров шрифта, минимум 14 px
```

## Git
Коммиты короткие, на английском. В `main` пушить так: `git fetch origin main`, `git rebase origin/main`, `git push origin HEAD:main`, без `--force`; затем сверить `git rev-parse HEAD` и `git ls-remote origin refs/heads/main`.
