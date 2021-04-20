<?php

namespace App\Models;

use App\Models\Youtubers;
use Illuminate\Database\Eloquent\Model;

class Activities extends Model
{
    protected $table = 'activities';

    protected $fillable = [
      'youtuber_id', 'publishedAt', 'title', 'description', 'videoId', 'views', 'likes', 'dislikes', 'comments'
    ];

    public function Yt()
    {
        return $this->hasOne(Youtubers::class, 'id', 'youtuber_id');
    }

}
