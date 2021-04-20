<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Youtube;
use App\Models\Requests;
use App\Models\Youtubers;
use App\Models\Categories;
use App\Models\Tags;
use Intervention\Image\ImageManagerStatic as Image;

class RequestController extends Controller
{
  public function requests()
  {
    $data = Requests::get();
    return view('admin/requests/index',  ['data' => $data]);
  }

  public function approveRequest($url)
  {
    $data = Youtube::getChannelById($url);
    $categories = Categories::get();
    $tags = Tags::get();
    return view('admin/requests/save', ['data' => $data, 'categories' => $categories, 'tags' => $tags]);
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
        'category_id' => $request['category_id'],
        'tags' => json_encode($request['tags']),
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
}
