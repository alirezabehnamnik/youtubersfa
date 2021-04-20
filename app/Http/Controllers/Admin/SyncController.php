<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use  alchemyguy\YoutubeLaravelApi\ChannelService;
use Youtube;
use App\Models\Youtubers;
use Intervention\Image\ImageManagerStatic as Image;

class SyncController extends Controller
{
  public function sync()
  {
    return view('admin/sync/index');
  }

  public function syncStart()
  {
    $part = 'id,snippet,statistics';
    $data = Youtubers::get('url');
    foreach ($data as $v) {
      $params = array('id'=> $v->url);
      $channelServiceObject  = new ChannelService;
      $channelDetails = $channelServiceObject->channelsListById($part, $params);
      $d = $channelDetails->items[0];
      $sql = Youtubers::where('url', $v->url)->update([
          'title' => $d->snippet->title,
          'avatar' => $d->snippet->thumbnails->medium->url,
          'subs' => $d->statistics->subscriberCount,
          'views' => $d->statistics->viewCount,
          'desc' => $d->snippet->description
      ]);
      if (!$sql) {
        return redirect()->back()->with('error', 'همگامسازی با مشکل مواجه شد!');
      }
      $path = $d->snippet->thumbnails->medium->url;
      $filename = $v->url;
      $i = Image::make($path)->save(public_path('images/avatar/' . $filename . '.jpg'));
    }
    return redirect()->back()->with('message', 'همگامسازی با موفقیت انجام شد.');
  }
}
