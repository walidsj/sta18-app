<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\UserGpaController;
use App\Http\Controllers\UserSkdController;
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

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/profile', [UserController::class, 'index'])->name('profile');

    Route::get('/my-gpa', [UserGpaController::class, 'index'])->name('user_gpa');

    Route::get('/my-gpa/{semester}', [UserGpaController::class, 'show'])->where('semester', '[0-9]+')->name('user_gpa.show');
    Route::post('/my-gpa', [UserGpaController::class, 'store'])->name('user_gpa.store');
    Route::get('/gpa/{user_gpa}', [UserGpaController::class, 'edit'])->name('user_gpa.edit');
    Route::put('/gpa/{user_gpa}', [UserGpaController::class, 'update'])->name('user_gpa.update');
    Route::post('/my-gpa/{semester}/lock', [UserGpaController::class, 'lock'])->where('semester', '[0-9]+')->name('user_gpa.lock');

    Route::get('/my-skd', [UserSkdController::class, 'index'])->name('user_skd');
    Route::post('/my-skd', [UserSkdController::class, 'store'])->name('user_skd.store');
    Route::get('/skd/{user_skd}', [UserSkdController::class, 'edit'])->name('user_skd.edit');
    Route::put('/skd/{user_skd}', [UserSkdController::class, 'update'])->name('user_skd.update');
    Route::post('/my-skd/{user_skd}/lock', [UserSkdController::class, 'lock'])->where('user_skd', '[0-9]+')->name('user_skd.lock');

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
