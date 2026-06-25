<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TelemetryController;
use App\Http\Controllers\Api\AlertController;
use App\Http\Controllers\Api\DeviceController;

Route::get('/telemetry/history', [TelemetryController::class, 'history']);

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
 Route::post('/alerts/check', [AlertController::class, 'check']);

    Route::get('/telemetry/live', [TelemetryController::class, 'live']);

    Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

/*Route::middleware('auth:sanctum')->group(function () {*/

   Route::middleware('auth:sanctum')->group(function () {

    Route::get('/profile', [AuthController::class, 'profile']);

    Route::post('/logout', [AuthController::class, 'logout']);

});

    Route::get('/telemetry/latest', [TelemetryController::class, 'latest']);

    

    Route::get('/alerts', [AlertController::class, 'index']);

    Route::post('/telemetry', [TelemetryController::class, 'store']);

    Route::get('/devices', [DeviceController::class, 'index']);

    Route::post('/devices', [DeviceController::class, 'store']);

    Route::put('/devices/{id}', [DeviceController::class, 'update']);

    Route::post('/devices/{id}/assign', [DeviceController::class, 'assign']);

    Route::get('/users', [UserController::class, 'index']);

    Route::post('/users', [UserController::class, 'store']);

    Route::put('/users/{id}', [UserController::class, 'update']);

    Route::delete('/users/{id}', [UserController::class, 'destroy']);

   
//}
//);
