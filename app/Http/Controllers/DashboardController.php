<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\UserGpa;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'courses_count' => Course::where('major_id', Auth::user()->major_id)->count(),
            'locked_user_gpas_count' => UserGpa::where('user_id', Auth::user()->id)
                ->where('locked', true)
                ->count()
        ]);
    }
}
