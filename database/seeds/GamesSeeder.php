<?php

use Illuminate\Database\Seeder;
use Carbon\Carbon;

class GamesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
      DB::table('games')->insert(
      [
         'name' => 'Dota 2',
         'tag' => 'dota2',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Counter-Strike: Global Offensive',
         'tag' => 'csgo',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Among Us',
         'tag' => 'amongus',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Warzone',
         'tag' => 'warzone',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Fortnite',
         'tag' => 'fortnite',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Apex Legends',
         'tag' => 'apex',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'World of Warcraft',
         'tag' => 'wow',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Minecraft',
         'tag' => 'minecraft',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'PlayerUnknowns Battlegrounds',
         'tag' => 'pubg',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Rainbow Six Siege',
         'tag' => 'r6',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'League of Legends',
         'tag' => 'lol',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Valorant',
         'tag' => 'valorant',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'GTA V',
         'tag' => 'gtav',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
      DB::table('games')->insert(
      [
         'name' => 'Phasmophobia',
         'tag' => 'phasmophobia',
         'created_at' => Carbon::now()->format('Y-m-d H:i:s'),
         'updated_at' => Carbon::now()->format('Y-m-d H:i:s')
      ]);
    }
}
