@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-right">
      @foreach ($data as $v)
        <div class="col-md-3">
            <div class="box-dark">
              <div class="yt-image">
                <img src="{{$v->snippet->thumbnails->medium->url}}" alt="{{$v->snippet->title}}" width="100%">

                <div class="yt-status">
                  <div style="float:right;">
                    <i class="fas fa-user" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="دنبال کنندگان"></i>
                    @if ($v->statistics->subscriberCount >= 1000 && $v->statistics->subscriberCount < 1000000)
                      {{number_format($v->statistics->subscriberCount/1000,1)}}K
                    @elseif ($v->statistics->subscriberCount >= 1000000)
                      {{number_format($v->statistics->subscriberCount/1000000,1)}}M
                    @elseif ($v->statistics->subscriberCount >= 1000000000)
                      {{number_format($v->statistics->subscriberCount/1000000000,1)}}B
                    @else
                      {{$v->statistics->subscriberCount}}
                    @endif
                  </div>
                  <div style="float:left;">
                    <i class="fas fa-eye" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="کل بازدید ها"></i>
                    @if ($v->statistics->viewCount >= 10000 && $v->statistics->viewCount < 1000000)
                      {{number_format($v->statistics->viewCount/10000,1)}}K
                    @elseif ($v->statistics->viewCount >= 1000000)
                      {{number_format($v->statistics->viewCount/1000000,1)}}M
                    @elseif ($v->statistics->viewCount >= 1000000000)
                      {{number_format($v->statistics->viewCount/1000000000,1)}}B
                    @else
                      {{$v->statistics->viewCount}}
                    @endif
                  </div>
                </div>

              </div>
              <div class="yt-text">
                <div class="yt-name">
                  {{$v->snippet->title}}
                </div>
                <div class="yt-desc">
                  {{$v->snippet->description}}
                </div>
              </div>
              <hr>
              <div class="yt-link text-center">
                <a href="https://youtube.com/channel/{{$v->id}}" target="_blank"> <button type="button" class="btn btn-md btn-danger" name="button"> مشاهده کانال </button> </a>
              </div>
              <br>
            </div>
        </div>
      @endforeach
    </div>
</div>
@endsection
