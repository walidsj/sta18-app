<?php

namespace App\Http\Controllers;

use App\Models\Semester;
use App\Models\User;
use App\Models\UserGpa;
use App\Models\UserSkd;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class RankingController extends Controller
{
    public function index()
    {
        /** 
         * Grouping nilai user_gpas per user.
         */
        $user_gpas = DB::table('user_gpas')
            ->where('users.major_id', Auth::user()->major_id)
            ->where('user_gpas.locked', true)
            ->select(DB::raw('users.id, SUM(courses.credit*gpas.score) as acc_score, SUM(courses.credit) as acc_credit'))
            ->join('users', 'users.id', '=', 'user_gpas.user_id')
            ->join('courses', 'courses.id', '=', 'user_gpas.course_id')
            ->join('gpas', 'gpas.id', '=', 'user_gpas.gpa_id')
            ->groupBy('users.id');

        /**
         * Joining group dari user yg berisi user_gpas ditambah dengan skd.
         */
        $users = DB::table('users')
            ->select(DB::raw("users.id as id, CONCAT(LEFT(users.npm,LENGTH(users.npm) -4),'XXXX') as npm, ROUND((user_gpas.acc_score / user_gpas.acc_credit), 2) as cum_score, user_skds.score as skd_score, ROUND((ROUND((user_gpas.acc_score / user_gpas.acc_credit), 2) * 60 / 4 + user_skds.score * 40 / 500), 2) as final_score"))
            ->joinSub($user_gpas, 'user_gpas', function ($join) {
                $join->on('users.id', '=', 'user_gpas.id');
            })
            ->join('user_skds', 'user_skds.user_id', '=', 'users.id')
            ->where('user_skds.locked', true)
            ->orderBy('final_score', 'desc')
            ->orderBy('cum_score', 'desc')
            ->orderBy('skd_score', 'desc')
            ->orderBy('users.name', 'asc');

        return Inertia::render('Ranking', [
            'users' => $users->get(),
            'users_paginate' => $users->paginate(20)
        ]);
    }
}
