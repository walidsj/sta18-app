<?php

namespace App\Http\Controllers;

use App\Models\Semester;
use App\Models\User;
use App\Models\UserSkd;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RankingController extends Controller
{
    public function index()
    {
        return Inertia::render('Ranking', [
            'user' => User::with('major')->findOrFail(Auth::user()->id),
            'user_gpas' => Semester::with(['user_gpas' => function ($q) {
                $q->where('user_id', Auth::user()->id);
            }, 'courses', 'user_gpas.gpa'])->where('major_id', Auth::user()->major_id)->get(),
            'user_skd' => UserSkd::where('user_id', Auth::user()->id)->first(),
            'users' => User::with('user_skd')->where('major_id', Auth::user()->major_id)->get()
        ]);
    }
}
