@extends('layouts.admin')

@section('content')
<div class="container">
  <div class="row">
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fab fa-youtube login-icon login-icon-cnt" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                {{count($channel)}}
            </div>
          </div>
        </div>
    </div>
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fas fa-stream login-icon login-icon-cnt" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                {{count($activities)}}
            </div>
          </div>
        </div>
    </div>
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fas fa-video login-icon login-icon-cnt" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                {{count($video)}}
            </div>
          </div>
        </div>
    </div>

  </div>
</div>
@endsection
