<?php

use App\Http\Controllers\UserController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return redirect()->route('login');
    // return Inertia::render('Welcome', [
    //     'canLogin' => Route::has('login'),
    //     'canRegister' => Route::has('register'),
    //     'laravelVersion' => Application::VERSION,
    //     'phpVersion' => PHP_VERSION,
    // ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/profile', [UserController::class, 'index'])->middleware(['auth', 'verified'])->name('profile');

Route::get('/ranking', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('ranking');

Route::get('/info', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('info');

Route::get('/simulation', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('simulation');



require __DIR__ . '/auth.php';
