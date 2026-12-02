# Black Shop — Telegram Mini App

Магазин виртов и аккаунтов как приложение внутри Telegram-бота:
интерфейс v6.0.0 + сервер на Rust (Axum) с базой SQLite.

## Структура

- `frontend/` — интерфейс магазина + `telegram-bridge.js` (интеграция с Telegram)
- `server/` — Rust-сервер: API, авторизация через Telegram, база SQLite (`blackshop.db`)
- `render.yaml` — конфиг для Render (создаёт сервис с правильными настройками)
- `API.md` — описание интерфейса сервера

## Что уже сделано для бесплатного хостинга

- **Gzip-сжатие** — интерфейс грузится быстрее.
- **Автопинг каждые 10 минут** — Render не усыпляет сервер, магазин открывается
  сразу (без «просыпания» 30–60 секунд). Адрес берётся из `RENDER_EXTERNAL_URL`,
  который Render подставляет сам.
- **Порт из `PORT`** — совместимо с Render и Railway без настроек.
- **Health-check `/api/health`** — Render следит за живостью сервера.

## Деплой с нуля (новый репозиторий) — по шагам

### Шаг 1. Создай новый репозиторий на GitHub

1. GitHub → правый верхний «+» → **New repository** → имя, например `black-shop` → **Private** → Create.
2. Распакуй этот архив. Внутри: `frontend/`, `server/`, `render.yaml`, `.gitignore`, `README.md`, `API.md`.
3. На странице репозитория: **uploading an existing file** → перетащи ВСЕ файлы и папки из архива → Commit changes.

### Шаг 2. Создай сервис на Render

1. render.com → **New + → Web Service** → подключи свой репозиторий.
2. Если Render увидит `render.yaml` — нажми **Apply** (настройки подставятся сами).
   Если нет — заполни вручную:
   - Runtime: **Rust**
   - Root Directory: **server**
   - Build Command: `cargo build --release`
   - Start Command: `cargo run --release`
   - Instance Type: **Free**
3. В разделе **Environment** добавь переменные:
   - `BOT_TOKEN` — токен бота (из @BotFather)
   - `ADMIN_ID` — твой Telegram ID (узнать можно у @userinfobot)
4. Нажми **Create Web Service** и жди, пока сборка пройдёт (первый раз 5–10 минут).
5. Адрес сервиса будет вида `https://имя-сервиса.onrender.com` — проверь,
   что открывается магазин.

### Шаг 3. Подключи Mini App к боту

1. @BotFather → `/mybots` → твой бот → **Bot Settings → Menu Button** →
   укажи адрес из шага 2 (`https://имя-сервиса.onrender.com`).
2. Открой бота → кнопка меню → магазин должен открыться.

## Важно

- Токен бота — это пароль. Не выкладывай его в открытых репозиториях и чатах.
  Если утёк — BotFather → `/revoke` и обнови переменную в Render.
- База SQLite живёт на диске сервиса. При бесплатном тарифе Render
  **файлы стираются при каждом перезапуске** — товары и заказы обнулятся.
  Для сохранения данных нужен постоянный диск (платный) или внешняя БД.
- Оплата цифровых товаров в Telegram — через **Telegram Stars** (комиссия ~30%).

## Что доработать в интерфейсе

Интерфейс сейчас хранит данные в localStorage. Чтобы он ходил в сервер,
замени обращения к локальному хранилищу на вызовы из `telegram-bridge.js`
(`BlackShopTG.getProducts()`, `createOrder()`, `addProduct()` — см. API.md).
