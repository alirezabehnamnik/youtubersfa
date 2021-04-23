<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Clicks extends Model
{
  protected $table = 'clicks';

  protected $fillable = [
    'type', 'youtuber_id', 'ip'
  ];
}
