<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Gpa;
use App\Models\Semester;
use App\Models\UserGpa;
use App\Models\UserSkd;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class UserGpaController extends Controller
{
    public function index()
    {
        // Mengumpulkan data ip (user_gpa)
        $user_gpas = UserGpa::select(DB::raw("SUM(locked) as locked_user_gpas_count, COUNT(id) as user_gpas_count, semester_id"))
            ->where('user_id', Auth::user()->id)
            ->groupBy('semester_id');

        // Mengumpulkan data mata kuliah
        $courses = Course::select(DB::raw("COUNT(id) as courses_count, semester_id"))
            ->where('major_id', Auth::user()->major_id)
            ->groupBy('semester_id');

        // Menyatukan data ip dan mata kuliah ke semester
        $semesters = Semester::select(DB::raw("*"))
            ->where('major_id', Auth::user()->major_id)
            ->leftJoinSub($user_gpas, 'user_gpas', function ($join) {
                $join->on('semesters.id', '=', 'user_gpas.semester_id');
            })
            ->leftJoinSub($courses, 'courses', function ($join) {
                $join->on('semesters.id', '=', 'courses.semester_id');
            })
            ->get();

        // Return view
        return Inertia::render('UserGpa', [
            'semesters' => $semesters,
            'user_skd' => UserSkd::where('user_id', Auth::user()->id)->first(),
        ]);
    }

    public function show($semester)
    {
        return Inertia::render('UserGpaShow', [
            'semester' => Semester::withCount(['user_gpas' => function ($q) {
                $q->where('user_id', Auth::user()->id);
            }, 'courses', 'locked_user_gpas'])->where('major_id', Auth::user()->major_id)->findOrFail($semester),
            'courses' => Course::with('user_gpa.gpa')->orderBy('name')->where('semester_id', $semester)->get(),
            'gpas' => Gpa::orderBy('score', 'desc')->get()
        ]);
    }

    public function edit($user_gpa)
    {
        return Inertia::render('UserGpaEdit', [
            'user_gpa' => UserGpa::with('course', 'gpa')
                ->where('user_id', Auth::user()->id)
                ->where('locked', '<>', true)
                ->findOrFail($user_gpa),
            'gpas' => Gpa::orderBy('score', 'desc')->get()
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            '*.user_id' => ['required', 'numeric'],
            '*.course_id' => ['required', 'numeric'],
            '*.semester_id' => ['required', 'numeric'],
            '*.gpa_id' => ['required', ' numeric'],
        ]);

        foreach ($data as $d) {
            $gpa = UserGpa::where('user_id', $d['user_id'])
                ->where('gpa_id', $d['gpa_id'])
                ->where('semester_id', $d['semester_id'])
                ->where('course_id', $d['course_id'])
                ->first();

            if (!empty($gpa)) {
                $gpa->update($d);
            } else {
                UserGpa::create($d);
            }
        }

        return redirect()->back()->with('success', 'Data berhasil disimpan.');
    }

    public function update(Request $request, UserGpa $user_gpa)
    {
        $data = $request->validate([
            'gpa_id' => ['required', ' numeric'],
        ]);

        $user_gpa->update($data);

        return redirect()->route('user_gpa.show', ['semester' => $user_gpa->semester_id])->with('success', 'Data berhasil diubah.');
    }

    public function lock($semester)
    {
        UserGpa::where('user_id', Auth::user()->id)
            ->where('semester_id', $semester)
            ->update(['locked' => true]);

        return redirect()->back()->with('success', 'Data semester ini berhasil dikunci.');
    }
}
