<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InformationController extends Controller
{
    public function index()
    {
        return Inertia::render('Information', [
            'informations' => Post::orderBy('created_at', 'desc')->get()
        ]);
    }
}
