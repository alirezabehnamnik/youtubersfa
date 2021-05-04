@php
  use App\Http\Controllers\Main\FarsiController;
@endphp
<div class="col-md-4 col-sm-6">
    <div class="box-dark">
      <div class="yt-image">
        <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="100%">
      </div>
      <div class="yt-text">
        <div class="yt-name">
            {{$v->title}}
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
          نظرات کاربران:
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
        @php
          $tags = FarsiController::getTagsName($v->tags);
        @endphp
        @foreach ($tags as $k)
          @if ($v->region == 'fa')
            <a href="{{route('tags', ['id' => $k->id])}}">
          @else
            <a href="{{route('en_tags', ['id' => $k->id])}}">
          @endif
          <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="تگ">
            <i class="fas fa-hashtag yt-icon" aria-hidden="true"></i>
              {{$k->name}}&nbsp;
          </span>
         </a>
        @endforeach
      </div>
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
