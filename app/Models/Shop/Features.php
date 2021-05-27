<?php

namespace App\Models\Shop;

use Illuminate\Database\Eloquent\Model;

class Features extends Model
{
    protected $table = 'shop_features';

    protected $fillable = [
      'name', 'type', 'values', 'required', 'enabled'
    ];

    protected $casts = [
        'values' => 'array',
    ];

}
