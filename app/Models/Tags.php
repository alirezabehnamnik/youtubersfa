<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tags extends Model
{
      protected $table = 'tags';

      /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
      'name', 'category_id'
    ];

    public function Cat()
    {
        return $this->hasOne(Categories::class, 'id');
    }
}
