<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\User;
use App\Models\UserBio;
use App\Models\UserGpa;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Request;
use Inertia\Inertia;

class RankingController extends Controller
{
    public function index()
    {
        $courses_count = Course::where('major_id', Auth::user()->major_id)
            ->count();

        /** 
         * Grouping nilai user_gpas per user.
         */
        $user_gpas = UserGpa::select(DB::raw('users.id, 
        COUNT(user_gpas.locked) as locked_user_gpas_count, 
        SUM(courses.credit*gpas.score) as acc_score, 
        SUM(courses.credit) as acc_credit'))
            ->where('user_gpas.locked', true)
            ->where('users.major_id', Auth::user()->major_id)
            ->join('users', 'users.id', '=', 'user_gpas.user_id')
            ->join('courses', 'courses.id', '=', 'user_gpas.course_id')
            ->join('gpas', 'gpas.id', '=', 'user_gpas.gpa_id')
            ->groupBy('users.id');

        /**
         * Joining group dari user yg berisi user_gpas ditambah dengan skd.
         */
        $users = User::select(DB::raw("users.id as id,
        CONCAT(LEFT(users.npm,LENGTH(users.npm) -4),'XXXX') as npm,
        TRUNCATE((user_gpas.acc_score / user_gpas.acc_credit), 2) as cum_score,
        user_skds.score as skd_score,
        (TRUNCATE((user_gpas.acc_score / user_gpas.acc_credit), 2) * 60 / 4 + user_skds.score * 40 / 500) as final_score"))
            ->joinSub($user_gpas, 'user_gpas', function ($join) {
                $join->on('users.id', '=', 'user_gpas.id');
            })
            ->join('user_skds', 'user_skds.user_id', '=', 'users.id')
            ->where('user_skds.locked', true)
            ->where('user_gpas.locked_user_gpas_count', $courses_count)
            ->orderBy('final_score', 'desc')
            ->orderBy('cum_score', 'desc')
            ->orderBy('skd_score', 'desc')
            ->orderBy('users.name', 'asc');
        $users_get = $users->get();

        /**
         * get personal info
         */
        $user_info = $users_get->filter(function ($user) {
            return $user->id == Auth::user()->id;
        })->first();
        $user_rank = $users_get->search(function ($user) {
            return $user->id === Auth::user()->id;
        });

        /**
         * get major info
         */
        $major_skds = $users_get->map(function ($item, $key) {
            return $item->skd_score;
        });

        $major_cums = $users_get->map(function ($item, $key) {
            return $item->cum_score;
        });

        $major_finals = $users_get->map(function ($item, $key) {
            return $item->final_score;
        });

        $major_all_data_count = UserBio::where('major_id', Auth::user()->major_id)->count();

        $major_registered_data_count = User::where('major_id', Auth::user()->major_id)->count();

        $major_locked_data_count = $users_get->count();

        /**
         * get user pagination
         */
        $user_page = $users->paginate(25);
        $first_item = $user_page->firstItem();

        return Inertia::render('Ranking', [
            'pagination' => [
                'list' => $user_page,
                'first_item' => $first_item
            ],
            'user_info' => [
                'data' => $user_info,
                'rank' => $user_rank + 1
            ],
            'major_info' => [
                'count' => [
                    'locked' => $major_locked_data_count,
                    'registered' => $major_registered_data_count,
                    'all' => $major_all_data_count
                ],
                'skd_scores' => [
                    'min' => $major_skds->min(),
                    'max' => $major_skds->max(),
                    'avg' => $major_skds->avg()
                ],
                'cum_scores' => [
                    'min' => $major_cums->min(),
                    'max' => $major_cums->max(),
                    'avg' => $major_cums->avg()
                ],
                'final_scores' => [
                    'min' => $major_finals->min(),
                    'max' => $major_finals->max(),
                    'avg' => $major_finals->avg()
                ]
            ]
        ]);
    }

    public function show()
    {
        $courses_count = Course::where('major_id', Auth::user()->major_id)
            ->count();

        /** 
         * Grouping nilai user_gpas per user.
         */
        $user_gpas = UserGpa::select(DB::raw('users.id, 
        COUNT(user_gpas.locked) as locked_user_gpas_count, 
        SUM(courses.credit*gpas.score) as acc_score, 
        SUM(courses.credit) as acc_credit'))
            ->where('user_gpas.locked', true)
            ->where('users.major_id', Auth::user()->major_id)
            ->join('users', 'users.id', '=', 'user_gpas.user_id')
            ->join('courses', 'courses.id', '=', 'user_gpas.course_id')
            ->join('gpas', 'gpas.id', '=', 'user_gpas.gpa_id')
            ->groupBy('users.id');

        /**
         * Joining group dari user yg berisi user_gpas ditambah dengan skd.
         */
        $users = User::select(DB::raw("users.id as id,
        CONCAT(LEFT(users.npm,LENGTH(users.npm) -4),'XXXX') as npm,
        TRUNCATE((user_gpas.acc_score / user_gpas.acc_credit), 2) as cum_score,
        user_skds.score as skd_score,
        (TRUNCATE((user_gpas.acc_score / user_gpas.acc_credit), 2) * 60 / 4 + user_skds.score * 40 / 500) as final_score"))
            ->joinSub($user_gpas, 'user_gpas', function ($join) {
                $join->on('users.id', '=', 'user_gpas.id');
            })
            ->join('user_skds', 'user_skds.user_id', '=', 'users.id')
            ->where('user_skds.locked', true)
            ->where('user_gpas.locked_user_gpas_count', $courses_count)
            ->when(empty(Request::all()), function ($query) {
                $query->orderBy('final_score', 'desc')
                    ->orderBy('cum_score', 'desc')
                    ->orderBy('skd_score', 'desc')
                    ->orderBy('users.name', 'asc');
            })
            ->when(
                Request::all()['order_by'] ?? null,
                function ($query, $order_by) {
                    switch ($order_by) {
                        case 'cum':
                            $query->orderBy('cum_score', 'desc')
                                ->orderBy('final_score', 'desc')
                                ->orderBy('skd_score', 'desc')
                                ->orderBy('users.name', 'asc');
                            break;
                        case 'skd':
                            $query->orderBy('skd_score', 'desc')
                                ->orderBy('final_score', 'desc')
                                ->orderBy('cum_score', 'desc')
                                ->orderBy('users.name', 'asc');
                            break;
                        default:
                            break;
                    }
                }
            );

        $users_get = $users->get();

        /**
         * get major info
         */
        $major_skds = $users_get->map(function ($item, $key) {
            return $item->skd_score;
        });

        $major_cums = $users_get->map(function ($item, $key) {
            return $item->cum_score;
        });

        $major_finals = $users_get->map(function ($item, $key) {
            return $item->final_score;
        });

        $major_all_data_count = UserBio::where('major_id', Auth::user()->major_id)->count();

        $major_registered_data_count = User::where('major_id', Auth::user()->major_id)->count();

        $major_locked_data_count = $users_get->count();

        return Inertia::render('FullRanking', [
            'filters' => Request::all('order_by'),
            'ranking'  => $users_get,
            'major_info' => [
                'count' => [
                    'locked' => $major_locked_data_count,
                    'registered' => $major_registered_data_count,
                    'all' => $major_all_data_count
                ],
                'skd_scores' => [
                    'min' => $major_skds->min(),
                    'max' => $major_skds->max(),
                    'avg' => $major_skds->avg()
                ],
                'cum_scores' => [
                    'min' => $major_cums->min(),
                    'max' => $major_cums->max(),
                    'avg' => $major_cums->avg()
                ],
                'final_scores' => [
                    'min' => $major_finals->min(),
                    'max' => $major_finals->max(),
                    'avg' => $major_finals->avg()
                ]
            ]
        ]);
    }
}
