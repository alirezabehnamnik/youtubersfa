<?php

namespace App\Models;
use App\Models\Categories;
use App\Models\Activities;
use App\Models\Ratings;
use App\Models\Games;

use Illuminate\Support\Facades\Auth;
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
    'code','title', 'avatar', 'subs', 'views', 'desc', 'url', 'category_id', 'games', 'twitch', 'aparat', 'instagram', 'twtitter', 'is_top', 'is_vip', 'region'
  ];

  protected $casts = [
      'games' => 'array',
  ];

  public function Cat()
  {
      return $this->hasOne(Categories::class, 'id', 'category_id');
  }

  public function Activity()
  {
      return $this->hasOne(Activities::class, 'id', 'youtuber_id');
  }

  public function Rates()
  {
      return $this->hasMany(Ratings::class, 'youtuber_id');
  }

  public function Game($id)
  {
      $data = Games::whereIn('id', $id)->get();
      return $data;
  }

  public function UpVotes()
  {
      $instance = $this->hasMany(Ratings::class, 'youtuber_id');
      $instance->getQuery()->where('rate','=', 1);
      return $instance;
  }

  public function DownVotes()
  {
      $instance = $this->hasMany(Ratings::class, 'youtuber_id');
      $instance->getQuery()->where('rate','=', 0);
      return $instance;
  }

  public function hasUVote()
  {
      $instance = $this->hasMany(Ratings::class, 'youtuber_id');
      $instance->getQuery()->where('rate','=', 1)->where('user_id', Auth::user()->id);
      return $instance;
  }

  public function hasDVote()
  {
      $instance = $this->hasMany(Ratings::class, 'youtuber_id');
      $instance->getQuery()->where('rate','=', 0)->where('user_id', Auth::user()->id);
      return $instance;
  }

}
