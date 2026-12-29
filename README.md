# User Management

Приложение для управления пользователями. После регистрации и входа можно искать пользователей, блокировать и разблокировать учётные записи, удалять выбранных пользователей или все неподтверждённые аккаунты.

[Открыть приложение на Vercel](https://user-management-kappa-vert.vercel.app)

## Локальный запуск

Понадобятся Node.js 24, pnpm 12.30.1 и запущенный Docker с Docker Compose. Все команды выполняй из корня репозитория. Docker запускает PostgreSQL 17 и почтовый сервер Mailpit. Фронтенд и API запускаются через pnpm.

### 1. Установи зависимости

Если pnpm ещё не установлен, выполни `npm install -g pnpm@12.30.1` до перехода в папку проекта.

```sh
git clone https://github.com/IK-Akmal/user-management.git
cd user-management
pnpm install
```

### 2. Настрой окружение

Если файла `.env` ещё нет, скопируй [пример](.env.example) в корень проекта.

**PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux**

```sh
cp .env.example .env
```

В `.env` заполни два поля.

- `POSTGRES_PASSWORD` — придумай пароль для локальной базы до первого запуска контейнера.
- `SESSION_SECRET` — вставь 64 шестнадцатеричных символа, которые выведет команда ниже.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Для локальной разработки оставь остальные значения из примера. Mailpit принимает письма без логина и пароля, поэтому `SMTP_USER` и `SMTP_PASSWORD` остаются пустыми. Не добавляй `.env` в Git.

### 3. Запусти сервисы и приложение

```sh
pnpm docker:up
pnpm --filter @app/backend db:migrate
pnpm dev
```

| Адрес | Что откроется |
| --- | --- |
| [localhost:5173](http://localhost:5173) | Приложение |
| [localhost:3000/api](http://localhost:3000/api) | Проверка API с ответом `Hello World!` |
| [localhost:8025](http://localhost:8025) | Входящие письма Mailpit |

Для проверки [зарегистрируйся](http://localhost:5173/register), открой письмо в Mailpit и перейди по ссылке подтверждения. Затем [войди](http://localhost:5173/login) и проверь таблицу пользователей.

### Остановка и повторный запуск

Останови `pnpm dev` сочетанием **Ctrl+C**, затем выполни `pnpm docker:down`. Данные PostgreSQL сохранятся в томе `postgres_data`.

Для следующего запуска достаточно `pnpm docker:up` и `pnpm dev`. Если после обновления проекта появились новые миграции, перед запуском приложения снова выполни `pnpm --filter @app/backend db:migrate`.

## Полезные команды

| Команда | Назначение |
| --- | --- |
| `pnpm --filter @app/frontend dev` | Запустить только React и Vite |
| `pnpm --filter @app/backend dev` | Запустить только NestJS |
| `pnpm docker:ps` | Проверить состояние контейнеров |
| `pnpm docker:logs` | Посмотреть логи PostgreSQL и Mailpit |
| `pnpm --filter @app/backend db:generate` | Создать миграцию после изменения схемы Drizzle |
| `pnpm lint` | Проверить код обоих приложений |
| `pnpm build` | Собрать оба приложения |

## Деплой на Vercel

К ветке `main` подключены два проекта Vercel. При отправке изменений Vercel пересобирает затронутые приложения.

| Проект | Корневая папка | Стек |
| --- | --- | --- |
| `user-management` | [apps/frontend](apps/frontend) | React, Vite, TypeScript, Tailwind CSS |
| `user-management-api` | [apps/backend](apps/backend) | NestJS, Drizzle ORM, PostgreSQL |

Локально Vite перенаправляет запросы `/api` на порт 3000. В production адрес API указан в [vercel.json](apps/frontend/vercel.json). При смене домена бэкенда обнови поле `destination`. При смене домена фронтенда обнови `APP_URL` на бэкенде, чтобы ссылки из писем открывали нужный сайт.

Бэкенд запущен на Node.js 24 с `NODE_OPTIONS=--experimental-require-module`. В production используются Neon и Brevo. Настройки хранятся в Vercel в переменных окружения бэкенда.

- **База данных.** Приложение и миграции читают отдельные переменные `POSTGRES_*` из [.env.example](.env.example). Для Neon укажи `POSTGRES_DB=user_management` и `POSTGRES_SSL=true`. Одной переменной `DATABASE_URL` недостаточно.
- **Сессии.** Укажи `NODE_ENV=production` и отдельный `SESSION_SECRET`. Сроки действия сессии и ссылки подтверждения задаются в миллисекундах через `SESSION_MAX_AGE` и `EMAIL_VERIFICATION_TTL_MS`.
- **Почта.** Укажи HTTPS-адрес фронтенда в `APP_URL`, заполни `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM` и `MAIL_FROM_NAME`.

Миграции не запускаются при сборке. Перед применением миграций к production проверь, что `POSTGRES_HOST` и `POSTGRES_DB` указывают на нужную базу.
