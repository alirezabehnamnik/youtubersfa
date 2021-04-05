<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Youtubers extends Model
{
    protected $table = 'youtubers';

    /**
   * The attributes that are mass assignable.
   *
   * @var array
   */
  protected $fillable = [
    'title', 'avatar', 'subs', 'views', 'desc', 'url', 'is_top', 'is_vip'
  ];
}
