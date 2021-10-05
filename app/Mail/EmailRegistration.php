<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class EmailRegistration extends Mailable
{
    use Queueable, SerializesModels;
    public $registrationUrl;
    protected $user;
    /**
     * Create a new message instance.
     *
     * @return void
     */
    public function __construct($url, $user)
    {
        $this->registrationUrl = $url;
        $this->user = $user;
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {
        $address = env('MAIL_FROM_ADDRESS');
        $name = env('MAIL_FROM_NAME');
        $subject = "Pendaftaran Akun STA '18";
        return $this->to($this->user)->subject($subject)->from($address, $name)->markdown('emails.registration', ['url' => $this->registrationUrl, 'user' => $this->user]);
    }
}
