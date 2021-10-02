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
            'user_gpas' => Semester::with('user_gpas.gpa', 'courses')->where('major_id', Auth::user()->major_id)->get(),
            'user_skd' => UserSkd::where('user_id', Auth::user()->id)->first()
        ]);
    }
}
