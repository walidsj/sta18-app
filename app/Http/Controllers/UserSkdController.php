<?php

namespace App\Http\Controllers;

use App\Models\UserSkd;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class UserSkdController extends Controller
{
    public function index()
    {
        return Inertia::render('UserSkd', [
            'user_skd' => UserSkd::where('user_id', Auth::user()->id)->first()
        ]);
    }

    public function edit($user_skd)
    {
        return Inertia::render('UserSkdEdit', [
            'user_skd' => UserSkd::where('user_id', Auth::user()->id)
                ->where('locked', '<>', true)
                ->findOrFail($user_skd)
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'user_id' => ['required', 'numeric'],
            'score' => ['required', 'numeric', 'max:500'],
        ]);

        $skd = UserSkd::where('user_id', Auth::user()->id)->first();
        if (!empty($skd)) {
            $skd->update($data);
        } else {
            UserSkd::create($data);
        }

        return redirect()->back()->with('success', 'Data berhasil disimpan.');
    }

    public function update(Request $request, UserSkd $user_skd)
    {
        $data = $request->validate([
            'score' => ['required', ' numeric', 'max:500'],
        ]);

        $user_skd->update($data);

        return redirect()->route('user_skd')->with('success', 'Data berhasil diubah.');
    }

    public function lock($user_skd)
    {
        UserSkd::where('user_id', Auth::user()->id)
            ->where('id', $user_skd)
            ->update(['locked' => true]);

        return redirect()->back()->with('success', 'Data nilai SKD berhasil dikunci.');
    }
}
