<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Youtubers;
use App\Models\Clicks;

class YoutubersController extends Controller
{
  public function youtubers()
  {
    $data = Youtubers::where('region', 'fa')->paginate(20);
    return view('admin/youtubers/fa', ['data' => $data]);
  }

  public function searchFa(Request $request)
  {
    $data = Youtubers::where('region', 'fa')->where('title', 'like', '%'.$request['search'].'%')->paginate(20);
    return view('admin/youtubers/fa', ['data' => $data]);
  }
  public function youtubersEn()
  {
    $data = Youtubers::where('region', 'en')->paginate(20);
    return view('admin/youtubers/en', ['data' => $data]);
  }

  public function searchEn(Request $request)
  {
    $data = Youtubers::where('region', 'en')->where('title', 'like', '%'.$request['search'].'%')->paginate(20);
    return view('admin/youtubers/en', ['data' => $data]);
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

  public function showCounts($id)
  {
    $channel = Clicks::where('type', 'channel')->where('youtuber_id', $id)->get();
    $activities = Clicks::where('type', 'activities')->where('youtuber_id', $id)->get();
    $video = Clicks::where('type', 'video')->where('youtuber_id', $id)->get();
    return view('admin.youtubers.activities.index', ['channel' => $channel, 'activities' => $activities, 'video' => $video]);
  }
}
