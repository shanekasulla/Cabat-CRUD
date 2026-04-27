# Cabat-CRUD

Laravel 12 + Inertia (React) ordering system with a dockerized MySQL.

## Prerequisites

- PHP 8.2+ and Composer
- Node 20+ and npm
- Docker Desktop (running)

## First-time setup

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
```

Make sure `.env` has:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=CabatDB
DB_USERNAME=root
DB_PASSWORD=root
```

## Run everything

```bash
composer dev
```

This starts MySQL in Docker, waits for it to be healthy, runs migrations, seeds the database on first boot (100 products, 100 orders, 1000 order items), then boots the Laravel server, queue worker, log tail, and Vite — all in one terminal.

App: http://localhost:8000

Test user with seeders data:

- Email: test@example.com
- Password: password
