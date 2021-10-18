<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserAgency extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'trial_id',
        'trial_option_id',
        'agency_id',
        'locked'
    ];
}
