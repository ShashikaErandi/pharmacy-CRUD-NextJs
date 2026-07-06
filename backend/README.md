# Pharmacy CRUD — Laravel Backend

This folder contains the **specific files** for a Medicine Inventory API. It's not a full
Laravel install (that has hundreds of framework files) — you'll generate a fresh Laravel
project and drop these files in. Takes about 5 minutes.

## Setup

```bash
# 1. Create a fresh Laravel project (anywhere outside this folder)
composer create-project laravel/laravel pharmacy-backend
cd pharmacy-backend

# 2. Copy these files into the matching paths in your new project:
#    app/Models/Medicine.php
#    app/Http/Controllers/Api/MedicineController.php
#    database/migrations/2024_01_01_000000_create_medicines_table.php
#    database/seeders/MedicineSeeder.php
#    routes/api.php               (overwrite the default one)
#    app/Events/MedicineCreated.php
#    app/Listeners/LogNewMedicineListener.php
#    app/Providers/EventServiceProvider.php   (see note below)

# 3. Configure your database in .env (SQLite is fastest for practice):
#    DB_CONNECTION=sqlite
#    then: touch database/database.sqlite
#    (remove/comment the other DB_* lines)

# 4. Run migrations + seed sample data
php artisan migrate
php artisan db:seed --class=MedicineSeeder

# 5. Enable CORS so React (localhost:5173) can call the API.
#    In config/cors.php, set:
#    'paths' => ['api/*'],
#    'allowed_origins' => ['http://localhost:5173'],

# 6. Register the event/listener pair.
#    Laravel 11+ auto-discovers listeners in app/Listeners, so this usually
#    works with zero config. If your app still boots via the classic
#    EventServiceProvider (Laravel 10 style, or Laravel 11 with
#    `--provider` config published), register it in
#    bootstrap/providers.php:
#      return [
#          App\Providers\AppServiceProvider::class,
#          App\Providers\EventServiceProvider::class,
#      ];

# 7. Start the queue worker (needed because the listener implements
#    ShouldQueue). For local practice, the "sync" driver in .env
#    (QUEUE_CONNECTION=sync) runs listeners immediately with no worker
#    needed — good for a quick demo. To see real async queueing:
#    QUEUE_CONNECTION=database
#    php artisan queue:table && php artisan migrate
#    php artisan queue:work

# 8. Start the server
php artisan serve
# API now live at http://127.0.0.1:8000/api/medicines
```

## Events & queues (matches the "queues, events" requirement in the JD)

- `MedicineController@store` dispatches `App\Events\MedicineCreated` after saving.
- `App\Listeners\LogNewMedicineListener` implements `ShouldQueue`, so it runs on
  the queue instead of blocking the API response — logs the new medicine and
  flags a warning if it was added with low stock.
- Swap `QUEUE_CONNECTION` in `.env` between `sync` (runs inline, easiest for
  practice) and `database` (real async queue you run with `queue:work`) to see
  the difference — a great thing to be able to explain in the interview.

## Endpoints

| Method | URL                     | Action                          |
|--------|-------------------------|----------------------------------|
| GET    | /api/medicines          | List (supports `?search=` & `?category=`) |
| POST   | /api/medicines          | Create                          |
| GET    | /api/medicines/{id}     | Show one                        |
| PUT    | /api/medicines/{id}     | Update                          |
| DELETE | /api/medicines/{id}     | Delete                          |

## Things worth practicing before the exam

- Explain `Route::apiResource` vs writing routes manually
- Explain `$fillable` (mass assignment protection)
- Explain the `Rule::unique(...)->ignore($id)` pattern used for the update validation
- Try adding: pagination page-size param, sorting (`?sort=quantity`), soft deletes
- Try writing a Feature test (`php artisan make:test MedicineTest`) hitting each endpoint
