<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('users')->insert([
            [
                'id' => 1,
                'name' => 'Moh. Walid Arkham Sani',
                'npm' => '2302180109',
                'email' => 'mohwalidas@gmail.com',
                'major_id' => 23,
                'password' => '$2y$10$o/VO6xDtBd38B52GLEpo7.NdNncBlKTutwGw3BDrRmv/U70bTOXAW',
                'role' => 'user',
                'user_type_id' => 1,
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now()
            ],
        ]);
    }
}
