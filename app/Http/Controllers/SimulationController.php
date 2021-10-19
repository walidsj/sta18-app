<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Trial;
use App\Models\TrialOption;
use App\Models\User;
use App\Models\UserAgency;
use App\Models\UserBio;
use App\Models\UserGpa;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SimulationController extends Controller
{
    public function show($trial_id, $trial_option_id = null)
    {
        $trial = Trial::findOrFail($trial_id);

        if ($trial->closed_at >= Carbon::now())
            return redirect()->route('trial')->with('error', 'Kesempatan simulasi ini tidak dibuka.');

        $options = TrialOption::with('user_type')
            ->where('trial_id', $trial_id)
            ->get();

        if ($trial_option_id) {
            $option =
                TrialOption::with('user_type')
                ->find($trial_option_id);
        } else {
            $option =
                TrialOption::with('user_type')
                ->where('trial_id', $trial_id)
                ->first();
        }

        $user_agency = UserAgency::where('user_id', Auth::user()->id)
            ->where('trial_option_id', $option->id)
            ->join('agencies', 'user_agencies.agency_id', '=', 'agencies.id')
            ->first();

        /** 
         * RANKING 
         */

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
        trial_options.title,
        CONCAT(LEFT(users.npm,LENGTH(users.npm) -4),'XXXX') as npm,
        TRUNCATE((user_gpas.acc_score / user_gpas.acc_credit), 2) as cum_score,
        user_skds.score as skd_score,
        (TRUNCATE((user_gpas.acc_score / user_gpas.acc_credit), 2) * 60 / 4 + user_skds.score * 40 / 500) as final_score"))
            ->joinSub($user_gpas, 'user_gpas', function ($join) {
                $join->on('users.id', '=', 'user_gpas.id');
            })
            ->join('user_skds', 'user_skds.user_id', '=', 'users.id')
            ->join('user_agencies', 'user_agencies.user_id', '=', 'users.id')
            ->join('trial_options', 'user_agencies.trial_option_id', '=', 'trial_options.id')
            ->where('user_agencies.trial_id', $trial_id)
            // ->where('user_agencies.trial_option_id', $option->id)
            ->where('user_skds.locked', true)
            ->where('user_gpas.locked_user_gpas_count', $courses_count)
            ->orderBy('final_score', 'desc')
            ->orderBy('cum_score', 'desc')
            ->orderBy('skd_score', 'desc')
            ->orderBy('users.name', 'asc');

        /** 
         * data prodi umum 
         */
        $major_all_data_count = UserBio::where('major_id', Auth::user()->major_id)->count();

        $major_attempted_data_count =
            UserAgency::where('trial_option_id', $option->id)
            ->where('trial_id', $trial_id)
            ->join('users', function ($join) {
                $join->on('users.id', '=', 'user_agencies.user_id')
                    ->where('users.major_id', '=', Auth::user()->major_id);
            })
            ->count();

        /** 
         * data agency prodi 
         */
        $major_attempted_selector_count = UserAgency::where('trial_id', $trial_id)
            // ->where('trial_option_id', $option->id)
            ->where('agency_id', $user_agency->id)
            ->join('users', function ($join) {
                $join->on('users.id', '=', 'user_agencies.user_id')
                    ->where('users.major_id', '=', Auth::user()->major_id);
            })
            ->get()
            ->count();

        $major_locked_selector_count =  $users->where('user_agencies.agency_id', $user_agency->id)->get()->count();


        /**
         * get personal info
         */
        $user_info =  $users->where('user_agencies.agency_id', $user_agency->id)->get()->filter(function ($user) {
            return $user->id == Auth::user()->id;
        })->first();
        $user_rank =  $users->where('user_agencies.agency_id', $user_agency->id)->get()->search(function ($user) {
            return $user->id === Auth::user()->id;
        });

        /**
         * get major info
         */
        $major_skds =  $users->where('user_agencies.agency_id', $user_agency->id)->get()->map(function ($item, $key) {
            return $item->skd_score;
        });

        $major_cums =  $users->where('user_agencies.agency_id', $user_agency->id)->get()->map(function ($item, $key) {
            return $item->cum_score;
        });

        $major_finals =  $users->where('user_agencies.agency_id', $user_agency->id)->get()->map(function ($item, $key) {
            return $item->final_score;
        });

        /**
         * get user pagination
         */
        $user_page = $users->where('user_agencies.agency_id', $user_agency->id)->paginate(10);
        $first_item = $user_page->firstItem();

        $major_locked_data_count = $users->where('user_agencies.trial_option_id', $option->id)->get()->count();


        return Inertia::render('Result/ResultShow', [
            'trial' => $trial,
            'options' => $options,
            'option' => $option,
            'user_agency' => $user_agency,
            'user_info' => [
                'data' => $user_info,
                'rank' => $user_rank + 1
            ],
            'major_info' => [
                'count' => [
                    'locked' => $major_locked_data_count,
                    'registered' => User::where('major_id', Auth::user()->major_id)->count(),
                    'attempted' => $major_attempted_data_count,
                    'all' => $major_all_data_count
                ],
                'selector_count' => [
                    'locked' => $major_locked_selector_count,
                    'all' => $major_attempted_selector_count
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
            ],
            'pagination' => [
                'list' => $user_page,
                'first_item' => $first_item
            ],
        ]);
    }
}
