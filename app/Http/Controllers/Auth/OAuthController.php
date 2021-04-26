<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use  alchemyguy\YoutubeLaravelApi\AuthenticateService;
use  alchemyguy\YoutubeLaravelApi\VideoService;

use App\Models\User;

class OAuthController extends Controller
{

    public function __construct()
    {
        ini_set('max_execution_time', 300);
    }

    public function auth()
    {
      $authObject  = new AuthenticateService;
      $authUrl = $authObject->getLoginUrl('email');
      return redirect($authUrl);
    }
    public function authback(Request $request)
    {
      $code = $request['code'];
      $identifier = $request['state'];
      $authObject  = new AuthenticateService;
      $authResponse = $authObject->authChannelWithCode($code);
      if (in_array('invalid token', $authResponse)) {
        return redirect('profile')->with('error', 'خطایی رخ داده است لطفا مجددا امتحان کنید!');
      }
      $channel = $authResponse['channel_details']['items'][0]['id'];
      $sql = User::where('id', Auth::user()->id)->update([
        'access_token' => $authResponse['token'],
      ]);
      if ($sql) {
        return redirect('profile')->with('message', 'اتصال به حساب گوگل با موفقیت انجام شد.');
      }
    }
    public function upload()
    {
     $googleToken = Auth::user()->access_token;
     $videoPath = public_path('video/1.mp4');
     $data = array('title'=>"test website",
  		'description'=>"youtuberfa upload video test",
  		'tags'=>"test",
  		'category_id'=>"1",
  		'video_status'=>"public");
      $videoServiceObject  = new VideoService;
      $response = $videoServiceObject->uploadVideo($googleToken, $videoPath, $data);
      dd($response);
    }
}
