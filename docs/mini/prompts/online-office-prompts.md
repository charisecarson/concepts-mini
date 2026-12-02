# Шпаргалка для онлайн-офиса (короткие триггеры)

Полные инструкции живут в репозитории `charisecarson/concepts-mini` (`docs/mini/prompts/`). В свой онлайн-офис достаточно скопировать короткие карточки ниже — при любом обновлении правил в репозитории они останутся актуальными автоматически.

---

### 1. Новый клиент → 2 варианта лендинга (Чат-Менеджер в Antigravity)
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/prompts/client-manager.md.
Запускай сценарий Чата-Менеджера для нового клиента (slug: {латиницей, например ivanova}).
Начни с Этапа 1 (сбор данных). Вот что у меня уже есть:
{вставь переписку, анкету, ссылку на b17 или напиши «пока ничего, задай вопросы»}
```

### 2. Финализация выбранного варианта + подготовка к WordPress
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/prompts/client-finalize.md.
Клиент: docs/mini/clients/{slug}/, утверждён вариант: {variant-a | variant-b}.
Финальные правки и материалы от психолога:
{вставь правки, реквизиты, ссылки, фото}
```

### 3. Сравнительный тест моделей (Antigravity vs ChatGPT Work)
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/experiments/README.md.
Выполни тестовый прогон по эталонному брифу docs/mini/experiments/benchmark-brief.md.
Сохрани результат в docs/mini/experiments/{название-прогона}/{модель}/ (2 варианта + превью или 1 вариант по заданию), прогони check_site.py / check-site.js и запушь.
```

### 4. Новое демо для витрины
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/prompts/new-demo.md.
Сделай новое демо в docs/mini/demos/{папка}/index.html.
Персонаж: {имя, пол, специализация, подход, формат, город}.
Тон: {«ты» или «вы»; регистр}. Настроение: {3–5 слов}. Фото: {0 / 1 / 2}.
```

### 5. Улучшить существующее демо
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/prompts/improve-demo.md.
Демо: docs/mini/demos/{calm | expert | warm}/index.html.
Что улучшить: {…}. Что сохранить: {…}.
```

### 6. Тестовая сборка по картинке-референсу
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/prompts/build-from-reference.md.
Картинка-референс приложена. Персонаж: придумай. Тон: {«вы» / «ты»; регистр}.
Степень близости: близко по композиции и ощущению.
```

### 7. Изменить или добавить элемент конструктора
```text
Прочитай AGENTS.md, docs/mini/prompts/_rules.md и docs/mini/prompts/{edit-builder.md | add-builder-element.md}.
Элемент: {код блока или идея нового элемента}.
Задача: {что изменить или добавить и зачем}.
```
