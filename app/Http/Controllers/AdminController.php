<?php

namespace App\Http\Controllers;

use App\Http\Controllers;
use Illuminate\Http\Request;
use  alchemyguy\YoutubeLaravelApi\ChannelService;

use App\Models\Requests;
use App\Models\Youtubers;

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
      unset($request['_token']);
      $sql = Youtubers::create([
          'title' => $request['title'],
          'avatar' => $request['avatar'],
          'subs' => $request['subs'],
          'views' => $request['views'],
          'desc' => $request['desc'],
          'url' => $request['url'],
          'is_top' => $request['is_top']
      ]);
      if ($sql) {
        Requests::where('url', $request['url'])->delete();
        return redirect('/admin/requests');
      }
    }

    public function rejectRequest($url)
    {
      Requests::where('url', $url)->delete();
      return redirect()->back()->with('message', 'درخواست با موفقیت حذف شد.');
    }
}
