<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ComplaintController;

Route::get('/complaints', [ComplaintController::class, 'index']);
Route::post('/complaints', [ComplaintController::class, 'store']);
Route::get('/complaints/{ticket}', [ComplaintController::class, 'show']);
Route::post('/complaints/{ticket}/status', [ComplaintController::class, 'updateStatus']);
