<?php

namespace App\Http\Controllers;

use App\Models\UserAgency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserAgencyController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'user_id' => ['required', 'numeric'],
            'trial_id' => ['required', 'numeric'],
            'trial_option_id' => ['required', 'numeric'],
            'agency_id' => ['required', 'numeric'],
        ]);

        $user_agency = UserAgency::where('user_id', Auth::user()->id)
            ->where('trial_option_id', $request->trial_option_id)
            ->first();

        if (!empty($user_agency)) {
            $user_agency->update($data);
        } else {
            UserAgency::create($data);
        }

        return redirect()->route('trial.show', ['trial' => $request->trial_id])->with('success', 'Data berhasil disimpan.');
    }

    public function lock($trial)
    {
        UserAgency::where('user_id', Auth::user()->id)
            ->where('trial_id', $trial)
            ->update(['locked' => true]);

        return redirect()->back()->with('success', 'Data semester ini berhasil dikunci.');
    }
}
