<?php

use App\Http\Controllers\AgencyController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\InformationController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\RankingController;
use App\Http\Controllers\SimulationController;
use App\Http\Controllers\TrialController;
use App\Http\Controllers\TrialOptionController;
use App\Http\Controllers\UserAgencyController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\UserGpaController;
use App\Http\Controllers\UserSkdController;
use Carbon\Carbon;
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

Route::middleware(['comingsoon'])->group(
    function () {

        Route::get('/', function () {
            return redirect()->route('login');
        });

        Route::middleware(['auth', 'verified'])->group(function () {

            Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

            Route::get('/profile', [UserController::class, 'index'])->name('profile');

            Route::get('/messages', [MessageController::class, 'index'])->name('message');
            Route::post('/messages', [MessageController::class, 'store'])->name('message.store');

            Route::get('/my-scores', [UserGpaController::class, 'index'])->name('user_gpa');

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

            Route::get('/ranking', [RankingController::class, 'index'])->name('ranking')->middleware(['gpaskd']);
            Route::get('/full-ranking', [RankingController::class, 'show'])->name('ranking.show')->middleware(['gpaskd']);

            Route::get('/info', [InformationController::class, 'index'])->name('info');

            // Route::get('/simulation', [TrialController::class, 'index'])->name('trial')->middleware(['gpaskd']);
            // Route::get('/simulation/{trial}', [TrialController::class, 'show'])->where('trial', '[0-9]+')->name('trial.show')->middleware(['gpaskd']);
            // Route::get('/my-simulation/{option}', [TrialOptionController::class, 'show'])->where('option', '[0-9]+')->name('trial_option.show')->middleware(['gpaskd']);

            // Route::post('/my-simulation', [UserAgencyController::class, 'store'])->name('user_agency.store')->middleware(['gpaskd']);
            // Route::post('/my-simulation/{trial}/lock', [UserAgencyController::class, 'lock'])->where('trial', '[0-9]+')->name('user_agency.lock')->middleware(['gpaskd']);

            // Route::get('/result/{trial}/option/{trial_option?}', [SimulationController::class, 'show'])->where('trial', '[0-9]+')->where('trial_option', '[0-9]+')->name('simulation.show')->middleware(['gpaskd']);
        });

        require __DIR__ . '/auth.php';
    }
);

Route::get('/cs', function () {
    if (Carbon::now() >= Carbon::parse(env('OPEN_DATE', null))) return redirect('/');
    return Inertia::render('ComingSoon', ['due_date' => env('OPEN_DATE', null)]);
})->name('comingsoon');
