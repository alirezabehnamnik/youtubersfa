<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use Carbon\Carbon;

use App\Models\Tickets;
use App\Models\TicketAnswers;
use App\Models\User;
use App\Models\Departments;

class TicketController extends Controller
{
    public function show($status)
    {
      if ($status == 'all') {
        $data = Tickets::orderBy('status', 'ASC')->paginate(20);
      } elseif ($status == 'pending') {
        $data = Tickets::where('status', 1)->orWhere('status', 3)->orderBy('status', 'ASC')->paginate(20);
      } elseif ($status == 'answered') {
        $data = Tickets::where('status', 2)->orderBy('status', 'ASC')->paginate(20);
      } elseif ($status == 'closed') {
        $data = Tickets::where('status', 4)->orWhere('status', 5)->orderBy('status', 'ASC')->paginate(20);
      } else {
        $data = null;
      }
      return view('admin.ticket.index', ['data' => $data, 'status' => $status]);
    }

    public function search(Request $request, $status)
    {
      if ($status == 'all') {
        $data = Tickets::where('title', 'like', '%'.$request['search'].'%')->orderBy('status', 'ASC')->paginate(20);
      } elseif ($status == 'pending') {
        $data = Tickets::where('status', 1)->orWhere('status', 3)->where('title', 'like', '%'.$request['search'].'%')->orderBy('status', 'ASC')->paginate(20);
      } elseif ($status == 'answered') {
        $data = Tickets::where('status', 2)->where('title', 'like', '%'.$request['search'].'%')->orderBy('status', 'ASC')->paginate(20);
      } elseif ($status == 'closed') {
        $data = Tickets::where('status', 4)->orWhere('status', 5)->where('title', 'like', '%'.$request['search'].'%')->orderBy('status', 'ASC')->paginate(20);
      } else {
        $data = null;
      }
      return view('admin.ticket.index', ['data' => $data, 'status' => $status]);
    }

    public function showTicket($id)
    {
      $data = Tickets::where('id', $id)->first();
      $answers = TicketAnswers::where('ticket_id', $id)->get();
      if (!$data) {
        return redirect()->back()->with('error', 'تیکت مورد نظر یافت نشد و یا شما اجازه دسترسی به این تیکت را ندارید!');
      }
      return view('admin.ticket.show', ['data' => $data, 'answers' => $answers]);
    }

    public function saveAnswer(Request $request, $id)
    {
      $user = Auth::guard('admins')->user();
      $time = Carbon::now()->format('Y-m-d-H-i-s');
      $array = array();
      $validated = $request->validate([
        'message' => ['required'],
      ]);
      if ($request['attachment']) {
        $allowedfileExtension=['jpeg','jpg','png','zip','rar'];
        foreach ($request['attachment'] as $v) {
          $rand = mt_rand(0, 9999);
          $extension = $v->extension();
          $check = in_array($extension,$allowedfileExtension);
          if (!$check) {
            return redirect()->back()->with('error', 'فرمت فایل پیوست مجاز نمی باشد!');
          }
          if (round($v->getSize() / 1024 > 2200)) {
            return redirect()->back()->with('error', 'حجم فایل پیوست, بیش از حد مجاز می باشد!');
          }
          $name = $user->username."-".$time."-".$rand.".".$extension;
          $url = $v->move(public_path('/images/attachments'), $name);
          array_push($array, $name);
        }
      }
      $sql = TicketAnswers::create([
          'admin_id' => $user->id,
          'ticket_id' => $id,
          'message' => $request['message'],
          'attachments' => $array,
          'created_at' => Carbon::now(),
          'updated_at' => Carbon::now()
      ]);
      Tickets::where('id', $id)->update([
        'status' => 2,
      ]);
      return redirect()->back()->with('message', 'پاسخ شما با موفقیت ارسال شد.');
    }

    public function closeTicket($id)
    {
      $sql = Tickets::where('id', $id)->update([
          'status' => 5
      ]);
      if ($sql) {
        return redirect()->back()->with('message', 'تیکت با موفقیت بسته شد.');
      } else {
        return redirect()->back()->with('error', 'خطایی رخ داده است لطفا مجددا تلاش کنید!');
      }
    }

    public function showCreate()
    {
      $users = User::get();
      $departments = Departments::where('enabled', 1)->get();
      return view('admin.ticket.create', ['users' => $users, 'departments' => $departments]);
    }

    public function saveCreate(Request $request)
    {
      $admin_id = Auth::guard('admins')->user()->id;
      $time = Carbon::now()->format('Y-m-d-H-i-s');
      $array = array();
      $validated = $request->validate([
        'department' => ['required'],
        'title' => ['required'],
        'question' => ['required'],
      ]);
      if ($request['attachment']) {
        $allowedfileExtension=['jpeg','jpg','png','zip','rar'];
        foreach ($request['attachment'] as $v) {
          $rand = mt_rand(0, 9999);
          $extension = $v->extension();
          $check = in_array($extension,$allowedfileExtension);
          if (!$check) {
            return redirect()->back()->with('error', 'فرمت فایل پیوست مجاز نمی باشد!');
          }
          if (round($v->getSize() / 1024 > 2200)) {
            return redirect()->back()->with('error', 'حجم فایل پیوست, بیش از حد مجاز می باشد!');
          }
          $name = Auth::user()->username."-".$time."-".$rand.".".$extension;
          $url = $v->move(public_path('/images/attachments'), $name);
          array_push($array, $name);
        }
      }
      $sql = Tickets::create([
          'admin_id' => $admin_id,
          'user_id' => $request['user_id'],
          'department_id' => $request['department'],
          'title' => $request['title'],
          'question' => $request['question'],
          'attachments' => $array,
          'status' => 2,
      ]);
      return redirect()->back()->with('message', 'تیکت شما با موفقیت ارسال شد. مدیران ما در اولین فرصت مشکل شما را بررسی خواهند کرد.');
    }
}
