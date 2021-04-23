<?php

namespace App\Models;

use App\Models\Categories;
use App\Models\Tags;

use Illuminate\Database\Eloquent\Model;

class Requests extends Model
{
    protected $table = 'requests';

    /**
   * The attributes that are mass assignable.
   *
   * @var array
   */
  protected $fillable = [
    'url', 'category_id', 'tags'
  ];

  public function Cat()
  {
      return $this->hasOne(Categories::class, 'id', 'category_id');
  }

  public function Tag()
  {
      return $this->hasMany(Tags::class, 'id','category_id');
  }
}
