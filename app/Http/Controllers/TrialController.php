<?php

namespace App\Http\Controllers;

use App\Models\Trial;
use App\Models\TrialOption;
use App\Models\UserAgency;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TrialController extends Controller
{
    public function index()
    {
        return Inertia::render('Simulation', [
            'trials' => Trial::all()
        ]);
    }

    public function show($id)
    {
        $trial = Trial::findOrFail($id);

        if ($trial->opened_at > Carbon::now() || $trial->closed_at < Carbon::now())
            return redirect()->route('trial')->with('error', 'Kesempatan simulasi ini tidak dibuka.');

        return Inertia::render('SimulationShow', [
            'trial' => $trial,
            'options' => TrialOption::with('user_type')
                ->select('trial_options.*', 'agencies.name as agency_name', 'user_agencies.locked')
                ->where('trial_options.trial_id', $id)
                ->leftJoin('user_agencies', function ($join) {
                    $join->on('trial_options.id', '=', 'user_agencies.trial_option_id')
                        ->where('user_agencies.user_id', '=', Auth::user()->id);
                })
                ->leftJoin('agencies', 'user_agencies.agency_id', '=', 'agencies.id')
                ->orderBy('trial_options.id')
                ->get(),
            'user_agencies_count' => UserAgency::where('user_id', Auth::user()->id)
                ->where('trial_id', $id)
                ->count()
        ]);
    }
}
