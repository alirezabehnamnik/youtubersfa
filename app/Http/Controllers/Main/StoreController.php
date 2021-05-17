<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Auth;

use App\Models\VipRanks;
use App\Models\Payments;

class StoreController extends Controller
{
    public function index()
    {
      $data = VipRanks::get();
      return view('store.index', ['data' => $data]);
    }

    public function purchase($id)
    {
      if (!Auth::user()) {
        return redirect()->back()->with('warning', 'برای خرید ابتدا باید وارد حساب کاربری خود در وبسایت شوید.');
      }
      if (Auth::user()->vip_id) {
        return redirect()->back()->with('warning', 'درحال حاظر شما یکی از سرویس های زیر را خریداری کرده اید. برای ارتقای سطح اکانت با مدیریت در ارتباط باشید.');
      }

      $data = VipRanks::where('id', $id)->first();
      return view('store.purchase', ['data' => $data]);
    }

    public function pay(Request $request)
    {
      $price = 0;
      $desc = null;
      $data = VipRanks::where('id', $request['vip_id'])->first();
      if ($request['month'] == 1) {
        $price = $data->price;
        $desc = 'خرید اکانت '. $data->name . ' یک ماهه';
      } elseif ($request['month'] == 3) {
        $price = $data->price3;
        $desc = 'خرید اکانت '. $data->name . ' سه ماهه';
      }
      $zarinpal = zarinpal()
                  ->amount(100)
                  ->request()
                  ->callback('localhost/store/pay/back')
                  ->description($desc)
                  ->email(Auth::user()->email)
                  ->send();
      if (!$zarinpal->success()) {
        return redirect()->back()->with('error', $zarinpal->error()->message());
      }
      $authority = $zarinpal->authority();

      $sql = Payments::create([
          'user_id' => Auth::user()->id,
          'vip_id' => $request['vip_id'],
          'price' => $price,
          'month' => $request['month'],
          'authority' => $authority,
          'enabled' => 2
      ]);

      if (!$sql) {
        return redirect()->back()->with('error', 'خطایی رخ داده است! لطفا مجددا تلاش کنید.');
      }

      return $zarinpal->redirect();

    }

    public function payBack()
    {
      $authority = request()->query('Authority');
      dd($authority);
    }
}
