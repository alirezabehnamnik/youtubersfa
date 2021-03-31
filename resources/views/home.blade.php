@extends('layouts.app')

@section('content')
<div class="container">
    <div class="row justify-content-right">
      @foreach ($data as $v)
        <div class="col-md-3">
            <div class="box-dark">
              <div class="yt-image">
                <img src="/images/{{$v->avatar}}" alt="{{$v->name}}" width="100%">
              </div>
              <div class="yt-text">
                <div class="yt-name">
                  {{$v->name}}
                </div>
                <div class="yt-desc">
                  {{$v->desc}}
                </div>
              </div>
            </div>
        </div>
      @endforeach
    </div>
</div>
@endsection
