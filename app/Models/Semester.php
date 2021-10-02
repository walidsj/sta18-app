<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

class Semester extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'major_id',
        'name',
    ];

    public function courses()
    {
        return $this->hasMany(Course::class);
    }

    public function user_gpas()
    {
        return $this->hasManyThrough(UserGpa::class, Course::class)->where('user_id', Auth::user()->id);
    }

    public function locked_user_gpas()
    {
        return $this->hasManyThrough(UserGpa::class, Course::class)
            ->where('user_id', Auth::user()->id)
            ->where('locked', true);
    }
}
