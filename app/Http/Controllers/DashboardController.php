<?php

namespace App\Http\Controllers;

use App\Models\Semester;
use App\Models\UserSkd;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'user_gpas' => Semester::with(['user_gpas' => function ($q) {
                $q->where('user_id', Auth::user()->id);
            }, 'courses', 'user_gpas.gpa'])->where('major_id', Auth::user()->major_id)->get(),
            'user_skd' => UserSkd::where('user_id', Auth::user()->id)->first()
        ]);
    }
}
