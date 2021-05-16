<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Carbon\Carbon;

use App\Models\User;
use App\Models\VipRanks;


class UserController extends Controller
{
    public function show()
    {
      $data = User::paginate(20);
      return view('admin.manage.users.index', ['data' => $data]);
    }

    public function search(Request $request)
    {
      $data = User::
                    where('name', 'like', '%'.$request['search'].'%')
                    ->orWhere('username', 'like', '%'.$request['search'].'%')
                    ->orWhere('email', 'like', '%'.$request['search'].'%')
                    ->paginate(20);
      return view('admin.manage.users.index', ['data' => $data]);
    }

    public function editVip($id)
    {
      $data = User::where('id', $id)->first();
      $ranks = VipRanks::get();
      return view('admin.manage.users.vip', ['data' => $data, 'ranks' => $ranks]);
    }

    public function saveEditVip(Request $request)
    {
      if ($request['vip_id'] == 0) {
        $vip = null;
      } else {
        $vip = $request['vip_id'];
      }
      $sql = User::where('id', $request['user_id'])->update([
          'vip_id' => $vip,
          'vip_date' => Carbon::now()->addDays(31)->startOfDay()
      ]);
      if ($sql) {
        return redirect('/admin/manage/users')->with('message', 'سطح حساب کاربری با موفقیت بروزرسانی شد.');
      } else {
        return redirect('/admin/manage/users')->with('error', 'خطایی رخ داده است!');
      }
    }

    public function checkVip()
    {
      $data = User::where('vip_id', '!=', NULL)->whereDate('vip_date', '<=', Carbon::now())->get();
      foreach ($data as $v) {
        $sql = User::where('id', $v->id)->update([
            'vip_id' => null,
            'vip_date' => null
        ]);
      }
    }

}
