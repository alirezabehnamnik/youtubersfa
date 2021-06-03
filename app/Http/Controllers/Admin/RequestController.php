<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Intervention\Image\ImageManagerStatic as Image;
use File;

use Youtube;
use App\Models\Requests;
use App\Models\Youtubers;
use App\Models\Categories;
use App\Models\Games;
use App\Models\Activities;

class RequestController extends Controller
{
  public function requests()
  {
    $data = Requests::paginate(20);
    return view('admin/requests/index',  ['data' => $data]);
  }

  public function approveRequest($url)
  {
    $data = Youtube::getChannelById($url);
    $categories = Categories::get();
    $games = Games::where('enabled', 1)->get();
    $fetch = Requests::where('url', $url)->first();
    return view('admin/requests/save', ['data' => $data, 'categories' => $categories, 'games' => $games, 'fetch' => $fetch]);
  }

  public function approveRequestSave(Request $request)
  {
    if (!$request['is_top']) {
      $request['is_top'] = 0;
    }
    if (!$request['is_vip']) {
      $request['is_vip'] = 0;
    }
    unset($request['_token']);
    $sql = Youtubers::create([
        'code' => mt_rand(1,9999),
        'title' => $request['title'],
        'avatar' => $request['avatar'],
        'subs' => $request['subs'],
        'views' => $request['views'],
        'desc' => $request['desc'],
        'url' => $request['url'],
        'category_id' => $request['category_id'],
        'games' => $request['games'],
        'twitch' => $request['twitch'],
        'aparat' => $request['aparat'],
        'instagram' => $request['instagram'],
        'twitter' => $request['twitter'],
        'url' => $request['url'],
        'region' => $request['region'],
        'is_top' => $request['is_top'],
        'is_vip' => $request['is_vip']
    ]);
    if ($sql) {
      $path = $request['avatar'];
      $filename = $request['url'];
      $i = Image::make($path)->save(public_path('images/avatar/' . $filename . '.jpg'));
      Requests::where('url', $request['url'])->delete();

      $activities = Youtube::getActivitiesByChannelId($request['url']);
      foreach ($activities as $k => $v) {
        $video = Youtube::getVideoInfo($v->contentDetails->upload->videoId);
        $act = Activities::create([
            'youtuber_id' => $sql->id,
            'publishedAt' => $v->snippet->publishedAt,
            'title' => $v->snippet->title,
            'description' => $v->snippet->description,
            'videoId' => $v->contentDetails->upload->videoId,
            'views' => $video->statistics->viewCount,
            'likes' => $video->statistics->likeCount,
            'dislikes' => $video->statistics->dislikeCount,
            'comments' => $video->statistics->commentCount
        ]);
        if (!$act) {
          return redirect()->back()->with('error', 'خطایی در ورود دیتا آخرین فعالیت ها رخ داده است!');
        }
        $path = public_path('images/activities/'. $request['url']);
        if(!File::isDirectory($path)){
            File::makeDirectory($path, 0777, true, true);
        }
        $i = Image::make($v->snippet->thumbnails->medium->url)->save(public_path('images/activities/'. $request['url'] .'/'. $k .'.jpg'));
      }

      return redirect('/admin/requests');
    }
  }

  public function rejectRequest($url)
  {
    Requests::where('url', $url)->delete();
    return redirect()->back()->with('message', 'درخواست با موفقیت حذف شد.');
  }
}
