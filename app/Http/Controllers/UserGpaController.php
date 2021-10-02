<?php

namespace App\Http\Controllers;

use App\Models\Semester;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class UserGpaController extends Controller
{
    public function index()
    {
        return Inertia::render('UserGpa', [
            'semesters' => Semester::withCount('courses')->where('major_id', Auth::user()->major_id)->get()
        ]);
    }

    public function show($semester)
    {
        return Inertia::render('UserGpaShow', [
            'semester' => Semester::with('courses')
                ->where('major_id', Auth::user()->major_id)
                ->findOrFail($semester)
        ]);
    }
}
