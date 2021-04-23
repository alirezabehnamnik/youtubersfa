<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
     public function run()
     {
       DB::table('admins')->insert(
       [
        'name' => 'Admin',
        'username' => 'Admin',
        'email' => 'Alirezabehnamnik@gmail.com',
        'password' => Hash::make('Alireza13751376@'),
        'flag' => '["z"]',
        'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
        'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
     }
}
