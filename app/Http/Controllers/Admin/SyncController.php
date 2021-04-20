<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Youtube;
use App\Models\Youtubers;
use App\Models\Activities;
use Intervention\Image\ImageManagerStatic as Image;
use File;

class SyncController extends Controller
{

  public function __construct()
  {
      ini_set('max_execution_time', 300);
  }

  public function sync()
  {
    return view('admin/sync/index');
  }

  public function syncStart()
  {
    $data = Youtubers::get('url');
    foreach ($data as $v) {
      $data = Youtube::getChannelById($v->url);
      $sql = Youtubers::where('url', $v->url)->update([
          'title' => $data->snippet->title,
          'avatar' => $data->snippet->thumbnails->medium->url,
          'subs' => $data->statistics->subscriberCount,
          'views' => $data->statistics->viewCount,
          'desc' => $data->snippet->description
      ]);
      if (!$sql) {
        return redirect()->back()->with('error', 'همگامسازی با مشکل مواجه شد!');
      }
      $path = $data->snippet->thumbnails->medium->url;
      $filename = $v->url;
      $i = Image::make($path)->save(public_path('images/avatar/' . $filename . '.jpg'));
    }
    return redirect()->back()->with('message', 'همگامسازی با موفقیت انجام شد.');
  }

  public function activitySync()
  {
    $data = Youtubers::select('id','url')->get();
    foreach ($data as $v) {
      $delete = Activities::where('youtuber_id', $v->id)->delete();
      $vid = Youtube::getActivitiesByChannelId($v->url);
      foreach ($vid as $k => $d) {
        $video = Youtube::getVideoInfo($d->contentDetails->upload->videoId);
        $act = Activities::create([
            'youtuber_id' => $v->id,
            'publishedAt' => $d->snippet->publishedAt,
            'title' => $d->snippet->title,
            'description' => $d->snippet->description,
            'videoId' => $d->contentDetails->upload->videoId,
            'views' => $video->statistics->viewCount,
            'likes' => $video->statistics->likeCount,
            'dislikes' => $video->statistics->dislikeCount,
            'comments' => $video->statistics->commentCount
        ]);
        if (!$act) {
          return redirect()->back()->with('error', 'خطایی در ورود دیتا آخرین فعالیت ها رخ داده است!');
        }
        $path = public_path('images/activities/'. $v->url);
        if(!File::isDirectory($path)){
            File::makeDirectory($path, 0777, true, true);
        }
        $i = Image::make($d->snippet->thumbnails->medium->url)->save(public_path('images/activities/'. $v->url .'/'. $k .'.jpg'));
      }
    }
    return redirect()->back()->with('message', 'همگامسازی فعالیت ها با موفقیت انجام شد.');
  }
}
