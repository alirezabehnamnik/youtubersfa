<?php

namespace App\Http\Controllers\Main;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

use App\Models\Youtubers;
use App\Models\Requests;
use App\Models\Categories;
use App\Models\Tags;
use App\Models\Activities;
use alchemyguy\YoutubeLaravelApi\ChannelService;
use Youtube;

class EnglishController extends Controller
{
    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {

    }

    public function index()
    {
        $favorites = null;
        if (isset(Auth::user()->favorites)) {
          $favIds = json_decode(Auth::user()->favorites);
          $favorites = Youtubers::whereIn('id', $favIds)->where('region', 'en')->where('enabled', 1)->orderBy('subs', 'DESC')->get();
        }
        $top = Youtubers::where('region', 'en')->where('enabled', 1)->where('is_top', 1)->orderBy('subs', 'DESC')->get();
        $vip = Youtubers::where('region', 'en')->where('enabled', 1)->where('is_vip', 1)->orderBy('subs', 'DESC')->get();
        $data = Youtubers::where('region', 'en')->where('enabled', 1)->orderBy('code', 'DESC')->paginate(6);
        return view('home', ['data' => $data, 'top' => $top, 'vip' => $vip, 'favorites' => $favorites]);
    }

    public function request()
    {
      return view('pages.request.index');
    }

    public function contactus()
    {
      return view('pages.contactus.index');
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
        $favorites = null;
        if (isset(Auth::user()->favorites)) {
          $favIds = json_decode(Auth::user()->favorites);
          $favorites = Youtubers::whereIn('id', $favIds)->where('region', 'en')->where('enabled', 1)->orderBy('subs', 'DESC')->get();
        }
        $top = Youtubers::where('region', 'en')->where('enabled', 1)->where('is_top', 1)->orderBy('subs', 'DESC')->get();
        $vip = Youtubers::where('region', 'en')->where('enabled', 1)->where('is_vip', 1)->orderBy('subs', 'DESC')->get();
        $data = Youtubers::where('region', 'en')->where('enabled', 1)->where('title', 'like', '%'.$request['search'].'%')->orderBy('subs', 'DESC')->paginate(6);
        return view('home', ['data' => $data, 'top' => $top, 'vip' => $vip, 'favorites' => $favorites]);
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

    public function showCategory($id)
    {
      $data = Youtubers::where('region', 'en')->where('category_id', $id)->paginate(6);
      $name = Categories::select('name')->where('id', $id)->first();
      return view('search.cat', ['data' => $data, 'name' => $name->name]);
    }

    public function showTag($id)
    {
      $tag = Tags::where('id', $id)->first();
      $data = Youtubers::where('region', 'en')->where('category_id', $tag->category_id)->paginate(6);
      return view('search.tag', ['data' => $data, 'name' => $tag->name]);
    }

    public function showActivities($id)
    {
      $data = Activities::where('youtuber_id', $id)->paginate(5);
      return view('pages.activities.index', ['data' => $data]);
    }
}
