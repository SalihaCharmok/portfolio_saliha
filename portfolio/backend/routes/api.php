<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

// Login: begrenzt Passwort-Raten (Brute-Force)
Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:8,1');

Route::get('/public/projects', [ProjectController::class, 'publicIndex']);

// Kontakt: begrenzt Spam / Missbrauch pro IP
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:6,1');

// Alles, was Auth benötigt (geschützt durch Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::apiResource('/projects', ProjectController::class);

});