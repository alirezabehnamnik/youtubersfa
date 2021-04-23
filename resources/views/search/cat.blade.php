@extends('layouts.app')

@section('pageTitle', 'دسته بندی ها')

@section('content')
<div class="container">
    <div class="row scrolling-pagination">
      <div class="col-md-12" style="color:#FFF;"> <h3> <i class="fas fa-star" aria-hidden="true"></i> کانال هایی که در دسته بندی {{$name}} قرار دارند </h3> </div>
      <hr>
        @foreach ($data as $v)
        <div class="col-md-4 col-sm-6">
            <div class="box-dark">
              <div class="yt-image">
                <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="100%">
              </div>
              <div class="yt-text">
                <div class="yt-name">
                    {{$v->title}}
                </div>
                <div class="yt-badge">
                  @if ($v->is_top)
                    <i class="fas fa-crown" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="پرطرفدار است"></i>
                  @endif
                  @if ($v->is_vip)
                    <i class="fas fa-star" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="پیشنهاد سایت"></i>
                  @endif
                </div>
                <hr>
                <div class="yt-desc">
                  {{ Str::limit($v->desc, 155) }}
                </div>
              </div>
              <div class="yt-stats">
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
                <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="کل بازدید ها">
                  <i class="fas fa-eye yt-icon" aria-hidden="true"></i>
                  @if ($v->views >= 10000 && $v->views < 1000000)
                    {{number_format($v->views/10000,1)}}K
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
                <a href="{{route('categories', ['id' => $v->cat->id])}}">
                  <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="دسته بندی">
                    <i class="fas fa-stream yt-icon" aria-hidden="true"></i>
                    {{$v->cat->name}}
                  </span>
                </a>
                <br>
                <br>
                @foreach ($v->cat->tags as $k)
                <a href="{{route('tags', ['id' => $k->id])}}">
                  <span class="yt-stat" data-toggle="tooltip" data-placement="top" title="تگ">
                    <i class="fas fa-hashtag yt-icon" aria-hidden="true"></i>
                      {{$k->name}}&nbsp;
                  </span>
                 </a>
                @endforeach
              </div>
              <div class="yt-link text-center">
                <a href="{{route('redirect', ['url' => $v->url])}}" target="_blank">
                  <button type="button" class="btn btn-md btn-danger btn-custom" name="button"> <i class="fas fa-eye" aria-hidden="true"></i> مشاهده کانال </button>
                </a>
                <a href="{{route('redirect', ['url' => $v->url])}}" target="_blank">
                  <button type="button" class="btn btn-md btn-warning btn-custom" name="button"> <i class="fas fa-list" aria-hidden="true"></i> آخرین ویدیو ها </button>
                </a>
              </div>
            </div>
        </div>
        @endforeach
      {{ $data->links() }}
    </div>
</div>
@endsection
