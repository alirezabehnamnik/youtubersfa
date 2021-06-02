<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;

use App\Models\Youtubers;

class Games extends Model
{
    protected $table = 'games';

      /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
      'name', 'tag'
    ];

    public function hasGame($id)
    {
        $data = Youtubers::where('url', Auth::user()->channel)->first();
        $d = in_array($id, $data->games);
        return $d;
    }
}
