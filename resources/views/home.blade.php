@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-right">
      <div class="col-md-12" style="color:#FFF;"> <h3> <i class="fas fa-crown" aria-hidden="true"></i> پرطرفدار ها </h3> </div>
      <hr>
      @foreach ($top as $v)
        <div class="col-md-3 col-sm-6">
            <div class="box-dark">
              <div class="yt-image">
                <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="100%">

                <div class="yt-status">
                  <div style="float:right;">
                    <i class="fas fa-user" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="دنبال کنندگان"></i>
                    @if ($v->subs >= 1000 && $v->subs < 1000000)
                      {{number_format($v->subs/1000,1)}}K
                    @elseif ($v->subs >= 1000000)
                      {{number_format($v->subs/1000000,1)}}M
                    @elseif ($v->subs >= 1000000000)
                      {{number_format($v->subs/1000000000,1)}}B
                    @else
                      {{$v->subs}}
                    @endif
                  </div>
                  <div style="float:left;">
                    <i class="fas fa-eye" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="کل بازدید ها"></i>
                    @if ($v->views >= 10000 && $v->views < 1000000)
                      {{number_format($v->views/10000,1)}}K
                    @elseif ($v->views >= 1000000)
                      {{number_format($v->views/1000000,1)}}M
                    @elseif ($v->views >= 1000000000)
                      {{number_format($v->views/1000000000,1)}}B
                    @else
                      {{$v->views}}
                    @endif
                  </div>
                </div>

              </div>
              <div class="yt-text">
                <div class="yt-name">
                  {{$v->title}}
                </div>
                <div class="yt-desc">
                  {{ Str::limit($v->desc, 155) }}
                  <hr>
                    دسته بندی:
                    <a href="{{route('categories', ['id' => $v->cat->id])}}">{{$v->cat->name}}</a>
                  <br>
                  @foreach ($v->cat->tags as $k)
                    <a href="{{route('tags', ['id' => $k->id])}}"> #{{$k->name}}&nbsp; </a>
                  @endforeach
                </div>
              </div>
              <hr>
              <div class="yt-link text-center">
                <a href="{{route('redirect', ['url' => $v->url])}}" target="_blank"> <button type="button" class="btn btn-md btn-danger btn-custom" name="button"> مشاهده کانال </button> </a>
              </div>
            </div>
        </div>
      @endforeach
    </div>
    <hr>
    <div class="row justify-content-right">
      <div class="col-md-12" style="color:#FFF;"> <h3> <i class="fas fa-star" aria-hidden="true"></i> پیشنهادات سایت </h3> <small> در این بخش کانال هایی که از نظر محتوایی متفاوت و خاص هستند , به انتخاب سایت نمایش داده می شوند. </small> </div>
      <hr>
      @foreach ($vip as $v)
        <div class="col-md-3 col-sm-6">
            <div class="box-dark">
              <div class="yt-image">
                <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="100%">

                <div class="yt-status">
                  <div style="float:right;">
                    <i class="fas fa-user" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="دنبال کنندگان"></i>
                    @if ($v->subs >= 1000 && $v->subs < 1000000)
                      {{number_format($v->subs/1000,1)}}K
                    @elseif ($v->subs >= 1000000)
                      {{number_format($v->subs/1000000,1)}}M
                    @elseif ($v->subs >= 1000000000)
                      {{number_format($v->subs/1000000000,1)}}B
                    @else
                      {{$v->subs}}
                    @endif
                  </div>
                  <div style="float:left;">
                    <i class="fas fa-eye" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="کل بازدید ها"></i>
                    @if ($v->views >= 10000 && $v->views < 1000000)
                      {{number_format($v->views/10000,1)}}K
                    @elseif ($v->views >= 1000000)
                      {{number_format($v->views/1000000,1)}}M
                    @elseif ($v->views >= 1000000000)
                      {{number_format($v->views/1000000000,1)}}B
                    @else
                      {{$v->views}}
                    @endif
                  </div>
                </div>

              </div>
              <div class="yt-text">
                <div class="yt-name">
                  {{$v->title}}
                </div>
                <div class="yt-desc">
                  {{ Str::limit($v->desc, 155) }}
                  <hr>
                    دسته بندی:
                    <a href="{{route('categories', ['id' => $v->cat->id])}}">{{$v->cat->name}}</a>
                  <br>
                  @foreach ($v->cat->tags as $k)
                    <a href="{{route('tags', ['id' => $k->id])}}"> #{{$k->name}}&nbsp; </a>
                  @endforeach
                </div>
              </div>
              <hr>
              <div class="yt-link text-center">
                <a href="{{route('redirect', ['url' => $v->url])}}" target="_blank"> <button type="button" class="btn btn-md btn-danger btn-custom" name="button"> مشاهده کانال </button> </a>
              </div>
            </div>
        </div>
      @endforeach
    </div>
    <hr>
    <div class="col-md-12" style="color:#FFF;"> <h3>
    @if (request()->get('search'))
      <i class="fas fa-search" aria-hidden="true"></i> نتیجه جستجو
    @else
      <i class="fab fa-youtube" aria-hidden="true"></i> تمامی کانال ها
    @endif
    </h3> </div>
    <br>
    <div class="row scrolling-pagination">
        @foreach ($data as $v)
          <div class="col-md-3 col-sm-6">
              <div class="box-dark">
                <div class="yt-image">
                  <img src="/images/avatar/{{$v->url}}.jpg" alt="{{$v->title}}" width="100%">

                  <div class="yt-status">
                    <div style="float:right;">
                      <i class="fas fa-user" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="دنبال کنندگان"></i>
                      @if ($v->subs >= 1000 && $v->subs < 1000000)
                        {{number_format($v->subs/1000,1)}}K
                      @elseif ($v->subs >= 1000000)
                        {{number_format($v->subs/1000000,1)}}M
                      @elseif ($v->subs >= 1000000000)
                        {{number_format($v->subs/1000000000,1)}}B
                      @else
                        {{$v->subs}}
                      @endif
                    </div>
                    <div style="float:left;">
                      <i class="fas fa-eye" aria-hidden="true" data-toggle="tooltip" data-placement="top" title="کل بازدید ها"></i>
                      @if ($v->views >= 10000 && $v->views < 1000000)
                        {{number_format($v->views/10000,1)}}K
                      @elseif ($v->views >= 1000000)
                        {{number_format($v->views/1000000,1)}}M
                      @elseif ($v->views >= 1000000000)
                        {{number_format($v->views/1000000000,1)}}B
                      @else
                        {{$v->views}}
                      @endif
                    </div>
                  </div>

                </div>
                <div class="yt-text">
                  <div class="yt-name">
                    {{$v->title}}
                  </div>
                  <div class="yt-desc">
                    {{ Str::limit($v->desc, 155) }}
                    <hr>
                      دسته بندی:
                      <a href="{{route('categories', ['id' => $v->cat->id])}}">{{$v->cat->name}}</a>
                    <br>
                    @foreach ($v->cat->tags as $k)
                      <a href="{{route('tags', ['id' => $k->id])}}"> #{{$k->name}}&nbsp; </a>
                    @endforeach
                  </div>
                </div>
                <br>
                <br>
                <div class="yt-link text-center">
                  <a href="{{route('redirect', ['url' => $v->url])}}" target="_blank"> <button type="button" class="btn btn-md btn-danger btn-custom" name="button"> مشاهده کانال </button> </a>
                </div>
              </div>
          </div>
        @endforeach
      {{ $data->links() }}
    </div>
</div>
@endsection
