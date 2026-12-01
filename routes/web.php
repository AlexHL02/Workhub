<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

Route::get('/login', function () {
    return Inertia::render('Login/Login');
})->name('login');

Route::post('/auth/email', function (Request $request) {
    dd($request->all());
})->name('auth.email');
