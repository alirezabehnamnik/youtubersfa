<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Hash;

use  alchemyguy\YoutubeLaravelApi\VideoService;
use Carbon\Carbon;

use App\Models\Youtubers;
use App\Models\Requests;
use App\Models\User;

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
      return view('auth.profile.channel.edit', ['data' => $yt]);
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

    public function showUpload()
    {
      return view('auth.profile.video.upload');
    }

    public function saveUpload(Request $request)
    {
      $validated = $request->validate([
        'title' => ['required', 'string', 'max:255'],
        'description' => ['required', 'string', 'max:255'],
        'video' => ['mimes:mp4'],
      ]);
      $file = $request->file('video');
      $rand = mt_rand(1, 9999999);
      $filename = $rand.'-'.Auth::user()->username.'-'.Carbon::now()->toDateString().'-'.$file->getClientOriginalName();
      $path = public_path('upload/videos/');
      $move = $file->move($path, $filename);

      // Upload to YouTube
      $googleToken = Auth::user()->access_token;
      $videoPath = public_path('upload/videos/'.$filename);
      $data = array(
        'title'=>$request['title'],
        'description'=>$request['description'],
        'tags'=>'asd,hfao',
        'category_id'=>"10",
        'video_status'=>"unlisted"
      );
      $videoServiceObject  = new VideoService;
      $response = $videoServiceObject->uploadVideo($googleToken, $videoPath, $data);
      if ($response) {
        return redirect()->back()->with('message', 'فایل با موقیت به سرور انتقال یافت. لطفا منتظر آپلود ویدئو توسط سرور باشید.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function changePasswordShow()
    {
      return view('auth.profile.password');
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
