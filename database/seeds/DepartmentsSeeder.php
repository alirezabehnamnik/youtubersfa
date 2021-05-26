<?php

use Illuminate\Database\Seeder;
use Carbon\Carbon;

class DepartmentsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
      DB::table('departments')->insert(
      [
       'name' => 'پشتیبانی فنی',
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
      DB::table('departments')->insert(
      [
       'name' => 'پشتیبانی مالی',
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
      DB::table('departments')->insert(
      [
       'name' => 'مدیریت',
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
    }
}
