<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
      DB::table('users')->insert(
      [
       'name' => 'Admin',
       'username' => 'Admin',
       'password' => Hash::make('Alireza13751376@'),
       'email' => 'Admin',
       'access_token' => '-',
       'channel' => '-',
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
    }
}
