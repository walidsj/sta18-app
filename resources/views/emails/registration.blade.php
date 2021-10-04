@component('mail::message')
# Halo, {{ $user->name }}!

Selamat datang di {{ env('APP_NAME') }}.

Berikut adalah data diri kamu yang terintegrasi dengan database mahasiswa PKN STAN lulusan 2021:
<br>
<br>
Nama : {{ $user->name }}<br>
Alamat Email : {{ $user->email }}<br>
NPM : {{ $user->npm }}<br>
Program Studi : {{ $user->major->name }}<br>

Pertama-tama sebelum akses fitur kami, silakan melanjutkan proses pendaftaran akun terlebih dahulu
melalui link berikut atau klik tombol di bawah ini.

@component('mail::button', ['url' => $url])
Lanjutkan Pendaftaran
@endcomponent

* Link hanya bisa digunakan dalam satu kali 24 jam.

Thanks,<br>
{{ config('app.name') }}
@endcomponent