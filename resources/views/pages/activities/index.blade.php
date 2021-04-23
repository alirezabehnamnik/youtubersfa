@extends('layouts.app')

@section('pageTitle', 'فعالیت ها')

@section('content')
<div class="container">
  @if ($updating == 1)
  <div class="row">
    <div class="col-12">
      <div class="showbox text-center">
        <div class="loader">
          <svg class="circular" viewBox="25 25 50 50">
            <circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="2" stroke-miterlimit="10"/>
          </svg>
        </div>
        <div class="up-text">
          <span>اطلاعات درحال بروزرسانی با یوتوب هستند لطفا چند دقیقه دیگر مجددا امتحان کنید.</span>
        </div>
      </div>
    </div>
  </div>
  @else
    <div class="row scrolling-pagination">
        @foreach ($data as $k => $v)
        <div class="col-md-4 col-sm-6">
            <div class="box-dark act-box">
              <div class="act-image">
                <img src="/images/activities/{{$v->Yt->url}}/{{$k}}.jpg" alt="{{$v->Yt->name}}" width="100%">
              </div>
              <div class="yt-text act-text">
                <div class="yt-name act-name">
                    {{$v->title}}
                </div>
                <hr>
                <div class="yt-desc">
                  {{ Str::limit($v->description, 155) }}
                </div>
              </div>
              <div class="yt-stats">
                <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="بازدید ها">
                  <i class="far fa-eye yt-icon" aria-hidden="true"></i>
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
                <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="لایک ها">
                  <i class="fas fa-heart yt-icon" aria-hidden="true"></i>
                  @if ($v->likes >= 1000 && $v->likes < 1000000)
                    {{number_format($v->likes/1000,1)}}K
                  @elseif ($v->likes >= 1000000)
                    {{number_format($v->likes/1000000,1)}}M
                  @elseif ($v->likes >= 1000000000)
                    {{number_format($v->likes/1000000000,1)}}B
                  @else
                    {{$v->likes}}
                  @endif
                </span>
                <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="دیسلایک ها">
                  <i class="fas fa-heart-broken yt-icon" aria-hidden="true"></i>
                  {{$v->dislikes}}
                </span>
                <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="کامنت ها">
                  <i class="fas fa-comment yt-icon" aria-hidden="true"></i>
                  @if ($v->comments >= 1000 && $v->comments < 1000000)
                    {{number_format($v->comments/1000,1)}}K
                  @elseif ($v->comments >= 1000000)
                    {{number_format($v->comments/1000000,1)}}M
                  @elseif ($v->comments >= 1000000000)
                    {{number_format($v->comments/1000000000,1)}}B
                  @else
                    {{$v->comments}}
                  @endif
                </span>
              </div>
              <div class="yt-link text-center">
                <a href="{{route('redirect', ['id' => $v->id, 'type' => 'video'])}}" target="_blank">
                  <button type="button" class="btn btn-md btn-danger btn-custom" name="button"> <i class="fas fa-play" aria-hidden="true"></i> مشاهده ویدئو </button>
                </a>
              </div>
            </div>
        </div>
        @endforeach
      {{ $data->links() }}
    </div>
  @endif
</div>
@endsection
