<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Youtube;
use Intervention\Image\ImageManagerStatic as Image;
use File;

use App\Models\Youtubers;
use App\Models\Activities;
use App\Models\Settings;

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

  public function randomOrder()
  {
    $data = Youtubers::get('url');
    foreach ($data as $v) {
      $sql = Youtubers::where('url', $v->url)->update([
          'code' => mt_rand(1,9999),
      ]);
      if (!$sql) {
        return redirect()->back()->with('error', 'همگامسازی با مشکل مواجه شد!');
      }
    }
  }

  public function syncStart()
  {
    $subs = 0;
    $data = Youtubers::get('url');
    foreach ($data as $v) {
      $data = Youtube::getChannelById($v->url);
      if (!$data->statistics->hiddenSubscriberCount) {
        $subs = $data->statistics->subscriberCount;
      }
      $sql = Youtubers::where('url', $v->url)->update([
          'title' => $data->snippet->title,
          'avatar' => $data->snippet->thumbnails->medium->url,
          'subs' => $subs,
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
    $this->randomOrder();
    return redirect()->back()->with('message', 'همگامسازی با موفقیت انجام شد.');
  }

  public function activitySync()
  {
    $updating = Settings::first()->update([
      'updating' => 1,
    ]);
    $data = Youtubers::select('id','url')->get();
    $turncate = Activities::truncate();
    foreach ($data as $v) {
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
        File::delete(public_path('images/activities/'. $v->url .'/'. $k .'.jpg'));
        $i = Image::make($d->snippet->thumbnails->medium->url)->save(public_path('images/activities/'. $v->url .'/'. $k .'.jpg'));
      }
    }
    $updating = Settings::first()->update([
      'updating' => 0,
    ]);
    return redirect()->back()->with('message', 'همگامسازی فعالیت ها با موفقیت انجام شد.');
  }
}
