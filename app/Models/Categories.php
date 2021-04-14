<?php

namespace App\Models;
use App\Models\Tags;
use Illuminate\Database\Eloquent\Model;

class Categories extends Model
{
      protected $table = 'categories';

      /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
      'name'
    ];

    public function Tags()
    {
        return $this->hasMany(Tags::class, 'category_id');
    }
}
