<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserGpa extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'semester_id',
        'course_id',
        'gpa_id',
        'locked',
    ];

    public function gpa()
    {
        return $this->belongsTo(Gpa::class);
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }

    public function semester()
    {
        return $this->belongsTo(Semester::class);
    }
}
