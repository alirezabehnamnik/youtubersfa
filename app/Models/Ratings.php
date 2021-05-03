<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ratings extends Model
{
    protected $table = 'ratings';

    protected $fillable = [
      'rate', 'youtuber_id', 'user_id'
    ];
}
