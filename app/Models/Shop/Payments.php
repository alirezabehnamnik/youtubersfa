<?php

namespace App\Models\Shop;

use Illuminate\Database\Eloquent\Model;

class Payments extends Model
{
    protected $table = 'shop_payments';

    protected $fillable = [
      'user_id', 'product_id', 'code', 'enabled'
    ];

}
