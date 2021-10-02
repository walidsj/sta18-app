<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class Course extends Model
{
    use HasFactory;

    public function user_gpa()
    {
        return $this->hasOne(UserGpa::class, 'course_id', 'id')->where('user_id', Auth::user()->id);
    }

    public function locked_user_gpa()
    {
        return $this->hasOne(UserGpa::class, 'course_id', 'id')
            ->where('user_id', Auth::user()->id)
            ->where('locked', true);
    }
}
