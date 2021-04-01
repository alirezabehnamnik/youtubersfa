<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Youtubers;
use App\Models\Requests;
use  alchemyguy\YoutubeLaravelApi\ChannelService;

class HomeController extends Controller
{
    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {

    }

    /**
     * Show the application dashboard.
     *
     * @return \Illuminate\Contracts\Support\Renderable
     */
    public function index()
    {
        $top = Youtubers::where('is_top', 1)->get();
        $data = Youtubers::orderBy('is_top', 'DESC')->paginate(4);
        return view('home', ['data' => $data, 'top' => $top]);
    }

    public function request()
    {
      return view('request');
    }
}
