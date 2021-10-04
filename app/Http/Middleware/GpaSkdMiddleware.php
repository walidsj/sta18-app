<?php

namespace App\Http\Middleware;

use App\Models\Course;
use App\Models\UserGpa;
use App\Models\UserSkd;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class GpaSkdMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        $locked_user_gpas_count = UserGpa::where('user_id', Auth::user()->id)
            ->where('user_gpas.locked', true)
            ->count();

        $courses_count = Course::where('major_id', Auth::user()->major_id)
            ->count();

        $user_skd_count = UserSkd::where('user_id', Auth::user()->id)->count();

        if ($locked_user_gpas_count == $courses_count && $user_skd_count > 0) {
            return $next($request);
        }

        return redirect()->route('user_gpa')->with('error', 'Peringkat bisa diakses jika data nilai lengkap.');
    }
}
