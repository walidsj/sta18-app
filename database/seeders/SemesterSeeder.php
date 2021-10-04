<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class SemesterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('semesters')->insert([
            /** ['id' => 11, 'name' => 'D III AKUNTANSI'],*/
            ['id' => 111, 'major_id' => 11, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 112, 'major_id' => 11, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 113, 'major_id' => 11, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 114, 'major_id' => 11, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 115, 'major_id' => 11, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 116, 'major_id' => 11, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 117, 'major_id' => 11, 'name' => 'Praktik Kerja Lapangan', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 118, 'major_id' => 11, 'name' => 'Karya Tulis Tugas Akhir', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],

            /** ['id' => 13, 'name' => 'D IV AKUNTANSI'], */
            ['id' => 131, 'major_id' => 13, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 132, 'major_id' => 13, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 133, 'major_id' => 13, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 134, 'major_id' => 13, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 135, 'major_id' => 13, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 136, 'major_id' => 13, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 137, 'major_id' => 13, 'name' => 'Semester VII', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 138, 'major_id' => 13, 'name' => 'Semester VIII', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],

            /** ['id' => 21, 'name' => 'D III PAJAK'], */
            ['id' => 211, 'major_id' => 21, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 212, 'major_id' => 21, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 213, 'major_id' => 21, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 214, 'major_id' => 21, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 215, 'major_id' => 21, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 216, 'major_id' => 21, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 217, 'major_id' => 21, 'name' => 'Praktik Kerja Lapangan', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 218, 'major_id' => 21, 'name' => 'Karya Tulis Tugas Akhir', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],

            /** ['id' => 23, 'name' => 'D III PBB/PENILAI'], */
            ['id' => 231, 'major_id' => 23, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 232, 'major_id' => 23, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 233, 'major_id' => 23, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 234, 'major_id' => 23, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 235, 'major_id' => 23, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 236, 'major_id' => 23, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 237, 'major_id' => 23, 'name' => 'Praktik Kerja Lapangan', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 238, 'major_id' => 23, 'name' => 'Karya Tulis Tugas Akhir', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],

            /** ['id' => 31, 'name' => 'D III KEPABEANAN DAN CUKAI'], */
            ['id' => 311, 'major_id' => 31, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 312, 'major_id' => 31, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 313, 'major_id' => 31, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 314, 'major_id' => 31, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 315, 'major_id' => 31, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 316, 'major_id' => 31, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 317, 'major_id' => 31, 'name' => 'Praktik Kerja Lapangan', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 318, 'major_id' => 31, 'name' => 'Karya Tulis Tugas Akhir', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],

            /** ['id' => 41, 'name' => 'D III KEBENDAHARAAN NEGARA'], */
            ['id' => 411, 'major_id' => 41, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 412, 'major_id' => 41, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 413, 'major_id' => 41, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 414, 'major_id' => 41, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 415, 'major_id' => 41, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 416, 'major_id' => 41, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 417, 'major_id' => 41, 'name' => 'Praktik Kerja Lapangan', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 418, 'major_id' => 41, 'name' => 'Karya Tulis Tugas Akhir', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],

            /** ['id' => 43, 'name' => 'D III MANAJEMEN ASET'] */
            ['id' => 431, 'major_id' => 43, 'name' => 'Semester I', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 432, 'major_id' => 43, 'name' => 'Semester II', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 433, 'major_id' => 43, 'name' => 'Semester III', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 434, 'major_id' => 43, 'name' => 'Semester IV', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 435, 'major_id' => 43, 'name' => 'Semester V', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 436, 'major_id' => 43, 'name' => 'Semester VI', 'showed' => true, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 437, 'major_id' => 43, 'name' => 'Praktik Kerja Lapangan', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
            ['id' => 438, 'major_id' => 43, 'name' => 'Karya Tulis Tugas Akhir', 'showed' => false, 'created_at' => Carbon::now(), 'updated_at' => Carbon::now()],
        ]);
    }
}
