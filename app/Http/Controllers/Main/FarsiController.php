<?php

namespace App\Http\Controllers\Main;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

use alchemyguy\YoutubeLaravelApi\ChannelService;
use Youtube;
use Carbon\Carbon;

use App\Models\Youtubers;
use App\Models\Requests;
use App\Models\Categories;
use App\Models\Activities;
use App\Models\Clicks;
use App\Models\Settings;
use App\Models\Ratings;
use App\Models\User;

class FarsiController extends Controller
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
          $favorites = Youtubers::whereIn('id', $favIds)->where('region', 'fa')->where('enabled', 1)->orderBy('subs', 'DESC')->get();
        }
        $top = Youtubers::where('region', 'fa')->where('enabled', 1)->where('is_top', 1)->orderBy('subs', 'DESC')->get();
        $vip = Youtubers::where('region', 'fa')->where('enabled', 1)->where('is_vip', 1)->orderBy('subs', 'DESC')->get();
        $data = Youtubers::where('region', 'fa')->where('enabled', 1)->withCount(['Rates'])->orderBy('code', 'DESC')->paginate(6);
        return view('home', ['data' => $data, 'top' => $top, 'vip' => $vip, 'favorites' => $favorites]);
    }

    public function request()
    {
      $categories = Categories::get();
      return view('pages.request.index', ['categories' => $categories]);
    }

    public function contactus()
    {
      return view('pages.contactus.index');
    }

    public function requestSave(Request $request)
    {
      $url = $request['url'];
      $condition = Str::startsWith($url, 'UC');
      $lenght = strlen($url);
      if (!$condition || $lenght != 24) {
        return redirect()->back()->with('error', 'فرمت آی دی کانال صحیح نمی باشد! لطفا آی دی را بررسی و مجددا امتحان کنید');
      }
      $sql = Youtubers::where('url', $url)->first();
      $sqll = Requests::where('url', $url)->first();
      if ($sql || $sqll) {
        return redirect()->back()->with('error', 'این کانال قبلا ثبت شده است و وجود دارد یا درحال بررسی می باشد!');
      } else {
        unset($request['_token']);
        $sql = Requests::create([
            'url' => $url,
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
          $favorites = Youtubers::whereIn('id', $favIds)->where('region', 'fa')->where('enabled', 1)->orderBy('subs', 'DESC')->get();
        }
        $top = Youtubers::where('region', 'fa')->where('enabled', 1)->where('is_top', 1)->orderBy('subs', 'DESC')->get();
        $vip = Youtubers::where('region', 'fa')->where('enabled', 1)->where('is_vip', 1)->orderBy('subs', 'DESC')->get();
        $data = Youtubers::where('region', 'fa')->where('enabled', 1)->where('title', 'like', '%'.$request['search'].'%')->orderBy('subs', 'DESC')->paginate(6);
        return view('home', ['data' => $data, 'top' => $top, 'vip' => $vip, 'favorites' => $favorites]);
      }
    }

    public function redirect($id, $type)
    {
      $ip = request()->ip();
      if ($type == 'channel') {
        $channel = Youtubers::where('id', $id)->first('url');
      }
      if ($type == 'video') {
        $video = Activities::select('youtuber_id','videoId')->where('id', $id)->first();
        $id = $video->youtuber_id;
      }
      $check = Clicks::where('youtuber_id', $id)->where('ip', $ip)->where('type', $type)->orderBy('created_at', 'desc')->first();
      if (!$check || $check->created_at->diffInSeconds(Carbon::now()) > 600) {
        $sql = Clicks::create([
            'type' => $type,
            'youtuber_id' => $id,
            'ip' => $ip
        ]);
      }
      if ($type == 'channel') {
        return redirect('https://youtube.com/channel/'.$channel->url);
      } elseif ($type == 'activities') {
        return redirect()->route('activities', ['id' => $id]);
      } elseif ($type == 'video') {
        return redirect('https://www.youtube.com/watch?v='.$video->videoId);
      }
    }

    public function showCategory($id)
    {
      $data = Youtubers::where('region', 'fa')->where('category_id', $id)->paginate(6);
      $name = Categories::select('name')->where('id', $id)->first();
      return view('search.cat', ['data' => $data, 'name' => $name->name]);
    }

    public function showTag($id)
    {
      $tag = Tags::where('id', $id)->first();
      $data = Youtubers::where('region', 'fa')->whereRaw("JSON_CONTAINS(tags, '[\"$id\"]' )")->paginate(6);
      return view('search.tag', ['data' => $data, 'name' => $tag->name]);
    }

    public function showActivities($id)
    {
        $update = Settings::first('updating');
        $data = Activities::where('youtuber_id', $id)->paginate(5);
        return view('pages.activities.index', ['data' => $data, 'updating' => $update->updating]);
    }

    public function rate($id,$type)
    {
      $check = Ratings::where('user_id', Auth::user()->id)->where('youtuber_id', $id)->where('rate', $type)->first();
      $check2 = Ratings::where('user_id', Auth::user()->id)->where('youtuber_id', $id)->first();
      if ($check) {
        return $this->removeRate($id);
      } elseif ($check2) {
        $this->removeRate($id);
      }
      $sql = Ratings::create([
          'user_id' => Auth::user()->id,
          'rate' => $type,
          'youtuber_id' => $id
      ]);
      if ($sql) {
        return redirect()->back();
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function removeRate($id)
    {
      $sql = Ratings::where('user_id', Auth::user()->id)->where('youtuber_id', $id)->delete();
      if ($sql) {
        return redirect()->back();
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public static function getTagsName($ids)
    {
      $ids = json_decode($ids);
      $data = Tags::whereIn('id', $ids)->get();
      return $data;
    }

    public function toggleFav($id)
    {
      $data = User::where('id', Auth::user()->id)->first();
      $array = json_decode($data->favorites);
      if (isset(Auth::user()->favorites)) {
        $check = in_array($id,$array);
      } else {
        $check = false;
        $array = array();
      }
      if ($check) {
        $key = array_search($id, $array);
        array_splice($array, $key, 1);
      } else {
        array_push($array, $id);
      }
      $sql = User::where('id', Auth::user()->id)->update([
        'favorites' => $array
      ]);
      return redirect()->back();
    }

    public static function isFavorite($id)
    {
      $data = User::where('id', Auth::user()->id)->first();
      $fav = json_decode($data->favorites);
      $check = in_array($id,$fav);
      return $check;
    }
}
