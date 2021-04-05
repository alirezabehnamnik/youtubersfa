<?php

namespace App\Http\Controllers;

use App\Http\Controllers;
use Illuminate\Http\Request;
use  alchemyguy\YoutubeLaravelApi\ChannelService;

use App\Models\Requests;
use App\Models\Youtubers;
use Intervention\Image\ImageManagerStatic as Image;

class AdminController extends Controller
{
    public function requests()
    {
      $data = Requests::get();
      return view('admin/requests/index',  ['data' => $data]);
    }

    public function approveRequest($url)
    {
      $part = 'id,snippet,statistics';
      $params = array('id'=> $url);
      $channelServiceObject  = new ChannelService;
      $channelDetails = $channelServiceObject->channelsListById($part, $params);
      $data = $channelDetails->items[0];
      return view('admin/requests/save', ['data' => $data]);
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
          'title' => $request['title'],
          'avatar' => $request['avatar'],
          'subs' => $request['subs'],
          'views' => $request['views'],
          'desc' => $request['desc'],
          'url' => $request['url'],
          'is_top' => $request['is_top'],
          'is_vip' => $request['is_vip']
      ]);
      if ($sql) {
        $path = $request['avatar'];
        $filename = $request['url'];
        $i = Image::make($path)->save(public_path('images/avatar/' . $filename . '.jpg'));
        Requests::where('url', $request['url'])->delete();
        return redirect('/admin/requests');
      }
    }

    public function rejectRequest($url)
    {
      Requests::where('url', $url)->delete();
      return redirect()->back()->with('message', 'درخواست با موفقیت حذف شد.');
    }

    public function youtubers()
    {
      $data = Youtubers::get();
      return view('admin/youtubers/index', ['data' => $data]);
    }

    public function youtubersTop($id)
    {
      $data = Youtubers::where('id', $id)->update([
          'is_top' => 1,
      ]);
      return redirect()->back();
    }

    public function youtubersUnTop($id)
    {
      $data = Youtubers::where('id', $id)->update([
          'is_top' => 0,
      ]);
      return redirect()->back();
    }

    public function youtubersVip($id)
    {
      $data = Youtubers::where('id', $id)->update([
          'is_vip' => 1,
      ]);
      return redirect()->back();
    }

    public function youtubersUnVip($id)
    {
      $data = Youtubers::where('id', $id)->update([
          'is_vip' => 0,
      ]);
      return redirect()->back();
    }

    public function youtubersDelete($id)
    {
      $data = Youtubers::where('id', $id)->update([
          'enabled' => 0,
      ]);
      return redirect()->back();
    }

    public function youtubersActive($id)
    {
      $data = Youtubers::where('id', $id)->update([
          'enabled' => 1,
      ]);
      return redirect()->back();
    }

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
