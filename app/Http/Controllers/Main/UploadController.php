<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

use  alchemyguy\YoutubeLaravelApi\VideoService;
use App\Models\UploadLogs;

class UploadController extends Controller
{
  public function showUpload()
  {
    return view('auth.profile.video.upload');
  }

  public function saveUpload(Request $request)
  {
    $check = UploadLogs::where('user_id', Auth::user()->id)->whereDate('created_at', Carbon::today())->get();
    if (!Auth::user()->vip_id) {
      return redirect()->back()->with('warning', 'حساب شما مجاز به آپلود ویدئو نمی باشد. برای ارتقای حساب با مدیریت در ارتباط باشید!');
    }
    if ($check->count() >= Auth::user()->Vip->uploads && Auth::user()->Vip->uploads != 0) {
      return redirect()->back()->with('warning', 'تعداد مجاز آپلود شما به پایان رسیده است. برای ارتقای حساب با مدیریت در ارتباط باشید!');
    }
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
    // $response = $videoServiceObject->uploadVideo($googleToken, $videoPath, $data);
    $response = true;
    if ($response) {
      $log = UploadLogs::create([
          'user_id' => Auth::user()->id,
          'video_name' => $filename
      ]);
      if (!$log) {
        return redirect()->back()->with('error', 'خطایی رخ داده است! لطفا با مدیریت در تماس باشید.');
      }
      return redirect()->back()->with('message', 'فایل با موقیت به سرور انتقال یافت. لطفا منتظر آپلود ویدئو توسط سرور باشید.');
    } else {
      return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
    }
  }
}
