<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VipRanks extends Model
{
  protected $table = 'vip_ranks';

  protected $fillable = [
    'name', 'title', 'uploads'
  ];

}
