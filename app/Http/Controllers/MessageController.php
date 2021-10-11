<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\MessageLabel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class MessageController extends Controller
{
    public function index()
    {
        return Inertia::render('Message', [
            'message_labels' => MessageLabel::orderBy('name')->get(),
            'messages' => Message::where('user_id', Auth::user()->id)
                ->select('messages.*', 'message_labels.name')
                ->join('message_labels', 'messages.message_label_id', '=', 'message_labels.id')
                ->orderBy('created_at', 'desc')
                ->get()
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'user_id' => ['required', 'numeric'],
            'message_label_id' => ['required', 'numeric'],
            'title' => ['required', 'string', 'max:255'],
            'text' => ['required', 'string', 'max:500'],
        ]);

        Message::create($data);

        return redirect()->route('message')->with('success', 'Pesan berhasil dikirim.');
    }
}
