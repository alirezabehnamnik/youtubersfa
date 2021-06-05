<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Youtube;
use App\Models\Requests;
use App\Models\Youtubers;
use App\Models\Categories;
use App\Models\User;
use App\Models\Games;

use Intervention\Image\ImageManagerStatic as Image;

class AdminController extends Controller
{

    public function showManage()
    {
      return view('admin.manage.index');
    }

    public function showCats()
    {
      $data = Categories::paginate(20);
      return view('admin.manage.cats.index', ['data' => $data]);
    }

    public function toggleCat($id,$status)
    {
      if ($status == 1) {
        $enb = 0;
      } elseif ($status == 0) {
        $enb = 1;
      }
      $sql = Categories::where('id', $id)->update([
          'enabled' => $enb,
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'بروزرسانی انجام شد');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function addCat()
    {
      return view('admin.manage.cats.add');
    }

    public function saveAddCat(Request $request)
    {
      unset($request['_token']);
      $sql = Categories::create([
          'name' => $request['name'],
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'دسته بندی با موفقیت افزوده شد.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function editCat($id)
    {
      $data = Categories::where('id', $id)->first();
      return view('admin.manage.cats.edit', ['data' => $data]);
    }

    public function saveEditCat(Request $request)
    {
      $sql = Categories::where('id', $request['id'])->update([
          'name' => $request['title'],
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'بروزرسانی انجام شد');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function showGames()
    {
      $data = Games::paginate(20);
      return view('admin.manage.games.index', ['data' => $data]);
    }

    public function toggleGame($id,$status)
    {
      if ($status == 1) {
        $enb = 0;
      } elseif ($status == 0) {
        $enb = 1;
      }
      $sql = Games::where('id', $id)->update([
          'enabled' => $enb,
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'بروزرسانی انجام شد');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function addGame()
    {
      return view('admin.manage.games.add');
    }

    public function saveAddGame(Request $request)
    {
      unset($request['_token']);
      if ($request->file('icon')) {
        $file = $request->file('icon');
        $filename = $request['tag'].'.'.$file->extension();
        $path = public_path('images/games/icon/');
        $move = $file->move($path, $filename);
      }
      $sql = Games::create([
          'name' => $request['title'],
          'tag' => $request['tag'],
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'دسته بندی با موفقیت افزوده شد.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function editGame($id)
    {
      $data = Games::where('id', $id)->first();
      return view('admin.manage.games.edit', ['data' => $data]);
    }

    public function saveEditGame(Request $request)
    {
      if ($request->file('icon')) {
        $file = $request->file('icon');
        $filename = $request['tag'].'.'.$file->extension();
        $path = public_path('images/games/icon/');
        $move = $file->move($path, $filename);
      }
      $sql = Games::where('id', $request['id'])->update([
          'name' => $request['title'],
          'tag' => $request['tag'],
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'بروزرسانی انجام شد');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

}
