@php
  use App\Http\Controllers\Main\FarsiController;
@endphp
<div class="col-12 col-lg-4 col-md-6">
    <div class="box-dark">
      <div class="yt-image">
        <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="100%">
      </div>
      <div class="yt-text">
        <div class="yt-name">
            {{$v->title}}
        </div>
        <div class="yt-buttons">
          @if ($v->aparat)
          <a href="https://aparat.com/{{$v->aparat}}/live" target="_blank" data-toggle="tooltip" data-placement="top" title="Aparat">
            <img src="/images/aparat.png" width="22" alt="" style="vertical-align: sub;">
          </a>
          @endif
          @if ($v->twitch)
            <a href="https://twitch.tv/{{$v->twitch}}" target="_blank" data-toggle="tooltip" data-placement="top" title="Twitch">
              <i class="fab fa-twitch" aria-hidden="true"></i>
            </a>
          @endif
          @if ($v->instagram)
            <a href="https://instagram.com/{{$v->instagram}}" target="_blank" data-toggle="tooltip" data-placement="top" title="Instagram">
              <i class="fab fa-instagram" aria-hidden="true"></i>
            </a>
          @endif
          @if ($v->twitter)
            <a href="https://twitter.com/{{$v->twitter}}" target="_blank" data-toggle="tooltip" data-placement="top" title="Twitter">
              <i class="fab fa-twitter" aria-hidden="true"></i>
            </a>
          @endif
        </div>
        <br>
        <div class="yt-badge">
          @if (Auth::user())
            @php
              $fav = null;
              if (isset(Auth::user()->favorites)) {
                $fav = FarsiController::isFavorite($v->id);
              }
            @endphp
            <a href="{{route('favorite' , ['id' => $v->id])}}">
              <i class="{{$fav ? 'fas' : 'far'}} fa-heart" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="افزودن به موردعلاقه ها"></i>
            </a>
          @endif
        </div>
        <div class="yt-rates">
          امتیاز کاربران:
          @if (Auth::user())
            <a href="{{route('rate', ['id' => $v->id, 'type' => '1'])}}" data-toggle="tooltip" data-placement="top" title="امتیاز مثبت">
              <i class="far fa-thumbs-up {{!$v->hasUVote->isEmpty() ? 'vote-up' : 'text-success'}}" aria-hidden="true"></i> {{$v->UpVotes->count()}}
            </a>
            <a href="{{route('rate', ['id' => $v->id, 'type' => '0'])}}" data-toggle="tooltip" data-placement="top" title="امتیاز منفی">
              <i class="far fa-thumbs-down {{!$v->hasDVote->isEmpty() ? 'vote-down' : 'text-danger'}}" aria-hidden="true"></i> {{$v->DownVotes->count()}}
            </a>
          @else
            <i class="far fa-thumbs-up text-success" data-toggle="tooltip" data-placement="top" title="برای ثبت نظر ابتدا وارد سایت شوید" aria-hidden="true"></i> {{$v->UpVotes->count()}}
            <i class="far fa-thumbs-down text-danger" data-toggle="tooltip" data-placement="top" title="برای ثبت نظر ابتدا وارد سایت شوید" aria-hidden="true"></i> {{$v->DownVotes->count()}}
          @endif
        </div>
        <hr>
        <div class="yt-desc">
          {{ Str::limit($v->desc, 155) }}
        </div>
      </div>
      <div class="yt-stats">
        @if ($v->subs != 0)
          <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="دنبال کنندگان">
            <i class="fas fa-user yt-icon" aria-hidden="true"></i>
            @if ($v->subs >= 1000 && $v->subs < 1000000)
              {{number_format($v->subs/1000,1)}}K
            @elseif ($v->subs >= 1000000)
              {{number_format($v->subs/1000000,1)}}M
            @elseif ($v->subs >= 1000000000)
              {{number_format($v->subs/1000000000,1)}}B
            @else
              {{$v->subs}}
            @endif
          </span>
        @endif
        <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="کل بازدید ها">
          <i class="fas fa-eye yt-icon" aria-hidden="true"></i>
          @if ($v->views >= 1000 && $v->views < 1000000)
            {{number_format($v->views/1000,1)}}K
          @elseif ($v->views >= 1000000)
            {{number_format($v->views/1000000,1)}}M
          @elseif ($v->views >= 1000000000)
            {{number_format($v->views/1000000000,1)}}B
          @else
            {{$v->views}}
          @endif
        </span>
        <br>
        <br>
        @if ($v->region == 'fa')
          <a href="{{route('categories', ['id' => $v->cat->id])}}">
        @else
          <a href="{{route('en_categories', ['id' => $v->cat->id])}}">
        @endif
          <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="دسته بندی">
            <i class="fas fa-stream yt-icon" aria-hidden="true"></i>
            {{$v->cat->name}}
          </span>
        </a>
        <br>
        <br>
      </div>
      @if ($v->category_id == 1 && $v->games)
      <hr>
        <div class="container">
          <div class="row">
            @foreach ($v->Game($v->games) as $g)
              <div class="col-1 game-box">
                <div class="game-icon" data-toggle="tooltip" data-placement="top" title="{{$g->name}}">
                  <img src="/images/games/icon/{{$g->tag}}.png" width="32">
                </div>
              </div>
            @endforeach
          </div>
        </div>
      @endif
      <div class="yt-link text-center">
        <a href="{{route('redirect', ['id' => $v->id, 'type' => 'channel'])}}" target="_blank">
          <button type="button" class="btn btn-md btn-danger btn-custom" name="button"> <i class="fas fa-eye" aria-hidden="true"></i> مشاهده کانال </button>
        </a>
        <a href="{{route('redirect', ['id' => $v->id, 'type' => 'activities'])}}">
          <button type="button" class="btn btn-md btn-warning btn-custom"> <i class="fas fa-list" aria-hidden="true"></i> آخرین ویدئو ها </button>
        </a>
      </div>
    </div>
</div>
