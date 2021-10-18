<?php

namespace App\Http\Controllers;

use App\Models\Trial;
use App\Models\TrialOption;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SimulationController extends Controller
{
    public function show($id)
    {
        $trial = Trial::findOrFail($id);

        if ($trial->closed_at >= Carbon::now())
            return redirect()->route('trial')->with('error', 'Kesempatan simulasi ini tidak dibuka.');

        return Inertia::render('Result/ResultShow', [
            'trial' => $trial,
            'options' => TrialOption::with('user_type')
                ->where('trial_id', $id)
                ->get()
        ]);
    }
}
