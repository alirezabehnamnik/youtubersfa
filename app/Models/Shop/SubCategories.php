<?php

namespace App\Models\Shop;

use Illuminate\Database\Eloquent\Model;

use App\Models\Shop\Categories;

class SubCategories extends Model
{
    protected $table = 'shop_sub_categories';

    protected $fillable = [
      'name', 'category_id', 'enabled'
    ];

    public function Cat()
    {
        return $this->hasOne(Categories::class, 'id', 'category_id');
    }
}
