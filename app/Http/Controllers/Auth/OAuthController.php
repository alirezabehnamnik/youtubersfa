<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use  alchemyguy\YoutubeLaravelApi\AuthenticateService;

class OAuthController extends Controller
{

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
        dd($authResponse);
      }
}
