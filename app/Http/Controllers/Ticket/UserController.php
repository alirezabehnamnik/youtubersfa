<?php

namespace App\Http\Controllers\Ticket;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use App\Models\Tickets;

class UserController extends Controller
{
    public function show()
    {
      $data = Tickets::where('user_id', Auth::user()->id)->paginate(20);
      return view('ticket.index', ['data' => $data]);
    }

    public function search(Request $request)
    {
      $data = Tickets::
                    where('user_id', Auth::user()->id)
                    ->where('title', 'like', '%'.$request['search'].'%')
                    ->paginate(20);
      return view('ticket.index', ['data' => $data]);
    }

    public function showTicket($id)
    {
      $data = Tickets::where('user_id', Auth::user()->id)->where('id', $id)->first();
      if (!$data) {
        return redirect()->back()->with('error', 'تیکت مورد نظر یافت نشد و یا شما اجازه دسترسی به این تیکت را ندارید!');
      }
      return view('ticket.show', ['data' => $data]);
    }
}
