<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

use App\Models\Youtubers;

class randomOrder extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'randomOrder:run';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Randomize youtuber list';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
      $data = Youtubers::get('url');
      foreach ($data as $v) {
        $sql = Youtubers::where('url', $v->url)->update([
            'code' => mt_rand(1,9999),
        ]);
        if (!$sql) {
          echo 'Error: There was an error try again!';
        }
      }
      echo 'Done: Youtubers list randomized';
    }
}
