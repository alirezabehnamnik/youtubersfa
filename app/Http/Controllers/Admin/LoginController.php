<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    // Login form
    public function showLogin()
    {
      return view('admin.login');
    }
    public function login(Request $request)
    {
      $input = $request->all();
      $this->validate($request, [
        'username' => 'required',
        'password' => 'required',
      ]);

      $fieldType = filter_var($input['username'], FILTER_VALIDATE_EMAIL) ? 'email' : 'username';
      if(Auth::guard('admins')->attempt(array($fieldType => $input['username'], 'password' => $input['password'])))
      {
          return redirect()->route('admin_manage');
      }else{
          return redirect()->route('admin_show_login')->with('error','نام کاربری و یا رمزعبور اشتباه است.');
      }
    }

    // Logout form
    public function logout(Request $request) {
      Auth::guard('admins')->logout();
      return redirect('admin/login');
    }
}
