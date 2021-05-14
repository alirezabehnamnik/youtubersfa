<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Youtube;
use App\Models\Requests;
use App\Models\Youtubers;
use App\Models\Categories;
use App\Models\Tags;
use App\Models\User;

use Intervention\Image\ImageManagerStatic as Image;

class AdminController extends Controller
{

    public function getTags($id) {
      $tags = Tags::where('category_id', $id)->get();
      return response()->json($tags);
    }

    public function showManage()
    {
      return view('admin.manage.index');
    }

    public function showCats()
    {
      $data = Categories::get();
      return view('admin.manage.cats.index', ['data' => $data]);
    }

    public function toggleCat($id,$status)
    {
      if ($status == 1) {
        $sql = Categories::where('id', $id)->update([
            'enabled' => 0,
        ]);
        if ($sql) {
          return redirect()->back()->with('message', 'بروزرسانی انجام شد');
        } else {
          return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
        }
      } elseif ($status == 0) {
        $sql = Categories::where('id', $id)->update([
            'enabled' => 1,
        ]);
        if ($sql) {
          return redirect()->back()->with('message', 'بروزرسانی انجام شد');
        } else {
          return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
        }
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

    public function showTags()
    {
      $data = Tags::get();
      return view('admin.manage.tags.index', ['data' => $data]);
    }

    public function toggleTag($id,$status)
    {
      if ($status == 1) {
        $sql = Tags::where('id', $id)->update([
            'enabled' => 0,
        ]);
        if ($sql) {
          return redirect()->back()->with('message', 'بروزرسانی انجام شد');
        } else {
          return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
        }
      } elseif ($status == 0) {
        $sql = Tags::where('id', $id)->update([
            'enabled' => 1,
        ]);
        if ($sql) {
          return redirect()->back()->with('message', 'بروزرسانی انجام شد');
        } else {
          return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
        }
      }
    }

    public function editTag($id)
    {
      $data = Tags::where('id', $id)->first();
      $categories = Categories::get();
      return view('admin.manage.tags.edit', ['data' => $data, 'categories' => $categories]);
    }

    public function saveEditTag(Request $request)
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

    public function addTag()
    {
      $categories = Categories::get();
      return view('admin.manage.tags.add', ['categories' => $categories]);
    }

    public function saveAddTag(Request $request)
    {
      unset($request['_token']);
      $sql = Tags::create([
          'name' => $request['title'],
          'category_id' => $request['category_id'],
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'دسته بندی با موفقیت افزوده شد.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function showUsers()
    {
      $data = User::get();
      return view('admin.manage.users.index', ['data' => $data]);
    }

}
