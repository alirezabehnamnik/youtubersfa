<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Youtubers;
use App\Models\Requests;
use  alchemyguy\YoutubeLaravelApi\ChannelService;

class HomeController extends Controller
{
    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {

    }

    /**
     * Show the application dashboard.
     *
     * @return \Illuminate\Contracts\Support\Renderable
     */
    public function index()
    {
        $top = Youtubers::where('enabled', 1)->where('is_top', 1)->orderBy('subs', 'DESC')->get();
        $vip = Youtubers::where('enabled', 1)->where('is_vip', 1)->orderBy('subs', 'DESC')->get();
        $data = Youtubers::where('enabled', 1)->orderBy('subs', 'DESC')->paginate(4);
        return view('home', ['data' => $data, 'top' => $top, 'vip' => $vip]);
    }

    public function request()
    {
      return view('request');
    }

    public function contactus()
    {
      return view('contact');
    }

    public function requestSave(Request $request)
    {
      $sql = Youtubers::where('url', $request["url"])->first();
      $sqll = Requests::where('url', $request["url"])->first();
      if ($sql || $sqll) {
        return redirect()->back()->with('error', 'این کانال قبلا ثبت شده است و وجود دارد یا درحال بررسی می باشد!');
      } else {
        unset($request['_token']);
        $sql = Requests::create([
            'url' => $request['url']
        ]);
        return redirect()->back()->with('message', 'کانال با موفقیت ثبت شد.');
      }
    }

    public function search(Request $request)
    {
      if (empty($request->all())) {
        return index();
      } else {
        $top = Youtubers::where('enabled', 1)->where('is_top', 1)->orderBy('subs', 'DESC')->get();
        $vip = Youtubers::where('enabled', 1)->where('is_vip', 1)->orderBy('subs', 'DESC')->get();
        $data = Youtubers::where('enabled', 1)->where('title', 'like', '%'.$request['search'].'%')->orderBy('subs', 'DESC')->paginate(4);
        return view('home', ['data' => $data, 'top' => $top, 'vip' => $vip]);
      }
    }

    public function redirect($url)
    {
      $data = Youtubers::where('url', $url)->first('clicks');
      $cnt = $data->clicks;
      $cnt++;
      $sql = Youtubers::where('url', $url)->update([
          'clicks' => $cnt,
      ]);
      if (!$sql) {
        abort(500);
      }
      return redirect('https://youtube.com/channel/'.$url);
    }
}
