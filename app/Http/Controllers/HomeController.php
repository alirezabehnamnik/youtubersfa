<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Youtubers;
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
        $part = 'id,snippet,statistics';
        $params = array('id'=> 'UCGICgH_kwrD6eMuQKEPJdNg,UCWxlUwW9BgGISaakjGM37aw');
        $channelServiceObject  = new ChannelService;
        $channelDetails = $channelServiceObject->channelsListById($part, $params);
        $data = $channelDetails->items;
        return view('home', ['data' => $data]);
    }
}
