<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use  alchemyguy\YoutubeLaravelApi\AuthenticateService;
use  alchemyguy\YoutubeLaravelApi\VideoService;

use App\Models\User;
use App\Models\Youtubers;
use App\Models\Requests;

class OAuthController extends Controller
{

    public function __construct()
    {
        ini_set('max_execution_time', 300);
    }

    public function auth()
    {
      $authObject  = new AuthenticateService;
      $authUrl = $authObject->getLoginUrl(Auth::user()->email);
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
      if ($authResponse['channel_details']['items']) {
        $channel = $authResponse['channel_details']['items'][0]['id'];
        $this->registerChannel($channel);
      } else {
        $channel = null;
      }
      $sql = User::where('id', Auth::user()->id)->update([
        'access_token' => $authResponse['token'],
        'channel' => $channel,
      ]);
      if ($sql) {
        return redirect('profile')->with('message', 'اتصال به حساب گوگل با موفقیت انجام شد.');
      }
    }

    public function registerChannel($channel)
    {
      $yt = Youtubers::where('url', $channel)->first();
      $req = Requests::where('url', $channel)->first();
      if (!$yt && !$req) {
        $sql = Requests::create([
            'url' => $channel
        ]);
      }
    }

    public function disconnect()
    {
      $sql = User::where('id', Auth::user()->id)->update([
        'access_token' => null
      ]);
      if ($sql) {
        return redirect('profile')->with('message', 'You successfully disconnected your Google account.');
      }
    }

}
