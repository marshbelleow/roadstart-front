<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\BookingController;

Route::get('/client', [ClientController::class, 'index']);
Route::get('/client/{id}', [ClientController::class, 'show']);
Route::post('/client', [ClientController::class, 'store']);
Route::post('/client/login', [ClientController::class, 'login']);
Route::put('/client/{id}', [ClientController::class, 'update']);
Route::delete('/client/{id}', [ClientController::class, 'destroy']);

// Client Login
Route::post('/client/login', [ClientController::class, 'login']);   // Client login

Route::post('/bookings', [BookingController::class, 'store']);
Route::get('/bookings', [BookingController::class, 'index']);
Route::get('/bookings/{id}', [BookingController::class, 'show']);

// Optional: Authenticated user route using Sanctum (ignore if not using)
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

