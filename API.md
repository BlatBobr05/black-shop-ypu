# Black Shop API

Все запросы, кроме чтения товаров, требуют заголовок `x-telegram-init-data`
со значением `window.Telegram.WebApp.initData` — сервер проверяет подпись
Telegram и сам создаёт пользователя при первом входе.

## POST /api/auth

Проверка initData, создание пользователя. Возвращает `{ tg_id, username, role }`.
Роли: `buyer` (покупатель), `moderator`, `admin`. Пользователь из переменной
окружения `ADMIN_ID` получает роль `admin` автоматически.

## GET /api/products

Список товаров: `[{ id, title, description, price, category, stock }]`.

## POST /api/products *(admin / moderator)*

Добавить товар: `{ title, description, price, category, stock }`.

## POST /api/orders

Создать заказ: `{ product_id, quantity }`. Списывает остаток, создаёт запись
со статусом `pending` (подтверждение владельцем — как в текущем магазине).

## GET /api/orders

Свои заказы; админ и модератор видят все.

## GET /api/health

Проверка живости сервера.
