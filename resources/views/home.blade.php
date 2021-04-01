@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-right">
      @foreach ($data as $v)

        <div class="col-md-3">
            <div class="box-dark">
              <div class="yt-image">
                <img src="{{$v["avatar"]}}" alt="{{$v["title"]}}" width="100%">

                <div class="yt-status">
                  <div style="float:right;">
                    <i class="fas fa-user" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="دنبال کنندگان"></i>
                    @if ($v["subs"] >= 1000 && $v["subs"] < 1000000)
                      {{number_format($v["subs"]/1000,1)}}K
                    @elseif ($v["subs"] >= 1000000)
                      {{number_format($v["subs"]/1000000,1)}}M
                    @elseif ($v["subs"] >= 1000000000)
                      {{number_format($v["subs"]/1000000000,1)}}B
                    @else
                      {{$v["subs"]}}
                    @endif
                  </div>
                  <div style="float:left;">
                    <i class="fas fa-eye" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="کل بازدید ها"></i>
                    @if ($v["views"] >= 10000 && $v["views"] < 1000000)
                      {{number_format($v["views"]/10000,1)}}K
                    @elseif ($v["views"] >= 1000000)
                      {{number_format($v["views"]/1000000,1)}}M
                    @elseif ($v["views"] >= 1000000000)
                      {{number_format($v["views"]/1000000000,1)}}B
                    @else
                      {{$v["views"]}}
                    @endif
                  </div>
                </div>

              </div>
              <div class="yt-text">
                <div class="yt-name">
                  {{$v["title"]}}
                </div>
                <div class="yt-desc">
                  {{$v["desc"]}}
                </div>
              </div>
              <div class="yt-link text-center">
                <a href="https://youtube.com/channel/{{$v["url"]}}" target="_blank"> <button type="button" class="btn btn-md btn-danger" name="button"> مشاهده کانال </button> </a>
              </div>
            </div>
        </div>
      @endforeach
    </div>
</div>
@endsection
