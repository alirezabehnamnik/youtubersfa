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
        $s = '';
        $yt = Youtubers::get('link');
        foreach ($yt as $v) {
          $s .= $v->link.',';
        }
        $part = 'id,snippet,statistics';
        $params = array('id'=> $s);
        $channelServiceObject  = new ChannelService;
        $channelDetails = $channelServiceObject->channelsListById($part, $params);
        $data = $channelDetails->items;
        $array = array();
        foreach ($data as $v) {
          $array[$v->snippet->title] = array(
            'title' => $v->snippet->title,
            'avatar' => $v->snippet->thumbnails->medium->url,
            'subs' => $v->statistics->subscriberCount,
            'views' => $v->statistics->viewCount,
            'desc' => $v->snippet->description,
            'url' => $v->id
          );
        }

        return view('home', ['data' => $array]);
    }
}
