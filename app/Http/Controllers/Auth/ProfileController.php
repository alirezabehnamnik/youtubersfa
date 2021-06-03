<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Hash;

use Carbon\Carbon;

use App\Models\Youtubers;
use App\Models\Requests;
use App\Models\User;
use App\Models\Games;

class ProfileController extends Controller
{

    public function __construct()
    {
        ini_set('max_execution_time', 300);
    }

    public function index()
    {
      return view('auth.profile.index');
    }

    public function showChannelEdit()
    {
      $yt = Youtubers::where('url', Auth::user()->channel)->first();
      $req = Requests::where('url', Auth::user()->channel)->first();
      $games = Games::where('enabled', 1)->get();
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
      return view('auth.profile.channel.edit', ['data' => $yt, 'games' => $games]);
    }

    public function saveChannelEdit(Request $request)
    {
      if (count($request['games']) > 8) {
        return redirect()->back()->with('error', 'شما حداکثر می توانید 8 بازی انتخاب کنید!');
      }
      $sql = Youtubers::where('url', Auth::user()->channel)->update([
        'desc' => $request['desc'],
        'games' => $request['games'],
        'twitch' => $request['twitch'],
        'aparat' => $request['aparat'],
        'instagram' => $request['instagram'],
        'twitter' => $request['twitter']
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'توضیحات کانال شما با موفقیت ویرایش شد.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function changePasswordSave(Request $request)
    {
      $validated = $request->validate([
        'password' => ['required', 'string', 'min:8', 'confirmed'],
      ]);
      $sql = User::where('id', Auth::user()->id)->update([
          'password' => Hash::make($request['password'])
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'رمزعبور شما با موفقیت تغییر یافت.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }
}
