<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Youtubers;

class YoutubersController extends Controller
{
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
}
