<?php

namespace App\Models\Shop;

use Illuminate\Database\Eloquent\Model;

class Categories extends Model
{
    protected $table = 'shop_categories';

    protected $fillable = [
      'name', 'enabled'
    ];

    public function Department()
    {
        return $this->hasOne(Departments::class, 'id', 'department_id');
    }
}
