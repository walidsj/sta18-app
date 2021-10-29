<?php

namespace App\Http\Controllers;

use App\Models\Agency;
use App\Models\MajorAgency;
use App\Models\TrialOption;
use App\Models\UserAgency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TrialOptionController extends Controller
{
    public function show($id)
    {
        $option = TrialOption::with(['trial', 'user_type'])
            ->select('trial_options.*', 'agencies.name as agency_name', 'agencies.id as agency_id', 'user_agencies.locked')
            ->leftJoin('user_agencies', function ($join) {
                $join->on('trial_options.id', '=', 'user_agencies.trial_option_id')
                    ->where('user_agencies.user_id', '=', Auth::user()->id);
            })
            ->leftJoin('agencies', 'user_agencies.agency_id', '=', 'agencies.id')
            ->findOrFail($id);

        if ($option->locked == true) return redirect()->back()->with('error', 'Pilihan sudah dikunci tidak dapat diubah.');

        $selected = UserAgency::where('user_id', Auth::user()->id)
            ->where('trial_id', $option->trial_id)
            ->get();

        $selected_id = $selected->map(function ($item, $key) {
            return $item->agency_id;
        });

        return Inertia::render('SimulationOptionShow', [
            'option' => $option,
            'agencies' => MajorAgency::where('major_id', Auth::user()->major_id)
                ->join('agencies', 'agencies.id', '=', 'major_agencies.agency_id')
                ->where('user_type_id', $option->user_type_id)
                ->whereNotIn('agencies.id', $selected_id)
                ->orderBy('name')
                ->get()
        ]);
    }
}
