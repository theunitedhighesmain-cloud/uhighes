<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'enterprise.index');
Route::view('/file-complaint', 'file-complaint');
Route::view('/complaint-status', 'complaint-status');
Route::view('/ai-help', 'ai-help-center');
