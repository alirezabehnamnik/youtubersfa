<?php

namespace App\Http\Controllers\Main;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use Carbon\Carbon;

use App\Models\Tickets;
use App\Models\TicketAnswers;
use App\Models\Departments;

class TicketController extends Controller
{
    public function show()
    {
      $data = Tickets::where('user_id', Auth::user()->id)->orderBy('updated_at', 'DESC')->paginate(20);
      return view('ticket.index', ['data' => $data]);
    }

    public function search(Request $request)
    {
      $data = Tickets::
                    where('user_id', Auth::user()->id)
                    ->where('title', 'like', '%'.$request['search'].'%')
                    ->orderBy('status', 'ASC')->paginate(20);
      return view('ticket.index', ['data' => $data]);
    }

    public function new()
    {
      $departments = Departments::where('enabled', 1)->get();
      return view('ticket.new', ['departments' => $departments]);
    }

    public function newSave(Request $request)
    {
      $user_id = Auth::user()->id;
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
          'user_id' => $user_id,
          'department_id' => $request['department'],
          'title' => $request['title'],
          'question' => $request['question'],
          'attachments' => $array,
          'status' => 1,
      ]);
      return redirect()->back()->with('message', 'تیکت شما با موفقیت ارسال شد. مدیران ما در اولین فرصت مشکل شما را بررسی خواهند کرد.');
    }

    public function showTicket($id)
    {
      $data = Tickets::where('user_id', Auth::user()->id)->where('id', $id)->first();
      $answers = TicketAnswers::where('ticket_id', $id)->get();
      if (!$data) {
        return redirect()->back()->with('error', 'تیکت مورد نظر یافت نشد و یا شما اجازه دسترسی به این تیکت را ندارید!');
      }
      return view('ticket.show', ['data' => $data, 'answers' => $answers]);
    }

    public function saveAnswer(Request $request, $id)
    {
      $user = Auth::user();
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
          'user_id' => $user->id,
          'ticket_id' => $id,
          'message' => $request['message'],
          'attachments' => $array,
          'created_at' => Carbon::now(),
          'updated_at' => Carbon::now()
      ]);
      Tickets::where('id', $id)->update([
        'status' => 3,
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
}
