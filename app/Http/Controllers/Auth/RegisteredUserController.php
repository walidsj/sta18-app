<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\EmailRegistration;
use App\Models\User;
use App\Models\UserBio;
use App\Models\UserType;
use App\Providers\RouteServiceProvider;
use Carbon\Carbon;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     *
     * @return \Illuminate\View\View
     */
    public function firstCreate()
    {
        return Inertia::render('Auth/FirstRegister');
    }

    /**
     * Display the registration view.
     *
     * @return \Illuminate\View\View
     */
    public function firstStore(Request $request)
    {
        $request->validate([
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users', 'exists:user_bios'],
        ]);

        $token = Str::random(60);

        $user = UserBio::with('major')->where('email', $request->email)->firstOrFail();

        $existed_token = DB::table('register_queues')->where('email', $request->email);

        $registrationUrl = URL::temporarySignedRoute(
            'register.identity',
            Carbon::now()->addDays(1),
            ['token' => $token]
        );

        Mail::to($request->email)->send(new EmailRegistration($registrationUrl, $user));

        if ($existed_token->first()) {
            return redirect()->back()->with('success', 'Kami sudah mengirim email link pendaftaran, silakan cek kotak masuk atau folder spam.');
        } else {
            DB::table('register_queues')->insert([
                'email' => $request->email,
                'token' => $token,
                'created_at' => Carbon::now()
            ]);
        }

        return redirect()->route('login')->with('success', 'Link pendaftaran berhasil dikirim ke alamat email kamu. Silakan cek kotak masuk atau folder spam.');
    }

    /**
     * Display the registration view.
     *
     * @return \Illuminate\View\View
     */
    public function create(Request $request, $token)
    {
        if (!$request->hasValidSignature()) {
            return redirect()->route('login')->with('error', 'Link tidak valid.');
        }

        $user = DB::table('register_queues')
            ->select(['user_bios.*', 'majors.name as major_name', 'register_queues.token'])
            ->where('token', $token)
            ->join('user_bios', 'register_queues.email', '=', 'user_bios.email')
            ->join('majors', 'user_bios.major_id', '=', 'majors.id')
            ->first();

        if (!$user) {
            return redirect()->route('login')->with('error', 'Token tidak valid.');
        }

        return Inertia::render('Auth/Register', [
            'user_bios' => $user,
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
            'token' => ['required'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'user_type_id' => 'required|numeric'
        ]);

        $user_bio = DB::table('register_queues')
            ->select(['user_bios.*', 'majors.name as major_name', 'register_queues.token'])
            ->where('token', $request->token)
            ->join('user_bios', 'register_queues.email', '=', 'user_bios.email')
            ->join('majors', 'user_bios.major_id', '=', 'majors.id')
            ->first();

        if (!$user_bio) {
            return redirect()->route('login')->with('error', 'Token tidak valid.');
        }

        $user = User::create([
            'name' => $user_bio->name,
            'npm' => $user_bio->npm,
            'email' => $user_bio->email,
            'password' => Hash::make($request->password),
            'user_bio_id' => $user_bio->id,
            'major_id' => $user_bio->major_id,
            'user_type_id' => $request->user_type_id,
            'email_verified_at' => Carbon::now()
        ]);

        DB::table('register_queues')
            ->where('token', $request->token)
            ->delete();

        event(new Registered($user));

        Auth::login($user);

        return redirect(RouteServiceProvider::HOME)->with('success', 'Halo! Pendaftaran berhasil.');
    }
}
