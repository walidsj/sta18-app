<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TrialOption extends Model
{
    use HasFactory;

    public function trial()
    {
        return $this->belongsTo(Trial::class);
    }

    public function user_type()
    {
        return $this->belongsTo(UserType::class);
    }
}
