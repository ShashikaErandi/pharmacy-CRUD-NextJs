<?php

use App\Http\Controllers\Api\MedicineController;
use Illuminate\Support\Facades\Route;

// Full RESTful CRUD for medicines
// GET    /api/medicines           -> index (list, search, filter)
// POST   /api/medicines           -> store (create)
// GET    /api/medicines/{id}      -> show
// PUT    /api/medicines/{id}      -> update
// DELETE /api/medicines/{id}      -> destroy
Route::apiResource('medicines', MedicineController::class);
