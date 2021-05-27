<?php

namespace App\Models\Shop;

use Illuminate\Database\Eloquent\Model;

use App\Models\Shop\SubCategories;
use App\Models\Shop\Features;

class Products extends Model
{
    protected $table = 'shop_products';

    protected $fillable = [
      'name', 'code', 'inventory', 'price', 'features', 'tags', 'minimum', 'description', 'files', 'sub_category_id', 'tax', 'tax_on', 'enabled'
    ];

    protected $casts = [
        'features' => 'array',
        'tags' => 'array',
    ];

    public function subCat()
    {
        return $this->hasOne(SubCategories::class, 'id', 'sub_category_id');
    }

}
