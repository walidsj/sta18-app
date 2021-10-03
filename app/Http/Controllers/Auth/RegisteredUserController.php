<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Major;
use App\Models\User;
use App\Models\UserBio;
use App\Models\UserType;
use App\Providers\RouteServiceProvider;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     *
     * @return \Illuminate\View\View
     */
    public function create()
    {
        return Inertia::render('Auth/Register', [
            'user_types' => UserType::orderBy('name')->get()
        ]);
    }

    /**
     * Handle an incoming registration request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request)
    {
        $request->validate([
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users', 'exists:user_bios'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'user_type_id' => 'required|numeric'
        ]);

        $user_bio = UserBio::where('email', $request->email)->first();

        $user = User::create([
            'name' => $user_bio->name,
            'npm' => $user_bio->npm,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'user_bio_id' => $user_bio->id,
            'major_id' => $user_bio->major_id,
            'user_type_id' => $request->user_type_id,
        ]);

        event(new Registered($user));

        Auth::login($user);

        return redirect(RouteServiceProvider::HOME);
    }
}
