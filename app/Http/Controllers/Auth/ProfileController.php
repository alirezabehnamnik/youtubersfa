<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Models\Youtubers;
use App\Models\Requests;

class ProfileController extends Controller
{
    public function index()
    {
      return view('auth.profile.index');
    }

    public function showChannelEdit()
    {
      $yt = Youtubers::where('url', Auth::user()->channel)->first();
      $req = Requests::where('url', Auth::user()->channel)->first();
      if (!$yt && !$req) {
        return redirect()->back()->with('warning',
        '
        متاسفانه کانال شما ثبت نشده است. جهت ثبت , با حساب گوگل کانال خود وارد شوید و یا از طریق
        <a href="/request" target="_blank"> این لینک </a>
        اقدام به ثبت کنید.
        ');
      } elseif ($req) {
        return redirect()->back()->with('warning',
        '
        متاسفانه کانال شما هنوز توسط مدیریت تایید نشده است. لطفا صبور باشید.
        ');
      }
      return view('auth.profile.channel.edit', ['desc' => $yt->desc]);
    }

    public function saveChannelEdit(Request $request)
    {
      $sql = Youtubers::where('url', Auth::user()->channel)->update([
        'desc' => $request['desc']
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'توضیحات کانال شما با موفقیت ویرایش شد.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }
}
