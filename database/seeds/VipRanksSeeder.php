<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class VipRanksSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
      DB::table('vip_ranks')->insert(
      [
       'name' => 'برنزی',
       'title' => 'bronze',
       'uploads' => 2,
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
      DB::table('vip_ranks')->insert(
      [
       'name' => 'نقره ای',
       'title' => 'silver',
       'uploads' => 4,
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
      DB::table('vip_ranks')->insert(
      [
       'name' => 'طلایی',
       'title' => 'gold',
       'uploads' => 6,
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
      DB::table('vip_ranks')->insert(
      [
       'name' => 'ویژه',
       'title' => 'special',
       'uploads' => 0,
       'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
       'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
     ]);
    }
}
