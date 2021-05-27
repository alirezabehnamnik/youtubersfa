<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Shop\Products;

class MainController extends Controller
{
    public function show()
    {
      $data = Products::where('enabled', 1)->get();
      return view('shop.index', ['data' => $data]);
    }
}
