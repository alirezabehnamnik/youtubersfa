<?php

namespace App\Models;
use App\Models\Categories;
use App\Models\Activities;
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
    'title', 'avatar', 'subs', 'views', 'desc', 'url', 'category_id', 'tags', 'is_top', 'is_vip'
  ];

  public function Cat()
  {
      return $this->hasOne(Categories::class, 'id', 'category_id');
  }

  public function Activity()
  {
      return $this->hasOne(Activities::class, 'id', 'youtuber_id');
  }
}
