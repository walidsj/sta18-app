<?php

use App\Http\Controllers\UserController;
use App\Http\Controllers\UserGpaController;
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

Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    Route::get('/profile', [UserController::class, 'index'])->name('profile');

    Route::get('/my-ip', [UserGpaController::class, 'index'])->name('user_gpa');
    Route::get('/my-ip/{semester}', [UserGpaController::class, 'show'])->name('user_gpa.show');

    Route::get('/ranking', function () {
        return Inertia::render('Dashboard');
    })->name('ranking');

    Route::get('/info', function () {
        return Inertia::render('Dashboard');
    })->name('info');

    Route::get('/simulation', function () {
        return Inertia::render('Dashboard');
    })->name('simulation');
});


require __DIR__ . '/auth.php';
