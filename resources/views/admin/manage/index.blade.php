@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')


  <div class="row">
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fas fa-users login-icon" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                کاربران
            </div>
          </div>
          <div class="yt-link text-center">
            <a href="{{route('admin_users')}}">
              <button type="button" class="btn btn-md btn-primary btn-custom" name="button"> <i class="fas fa-cog" aria-hidden="true"></i> مدیریت </button>
            </a>
          </div>
        </div>
    </div>
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fas fa-list login-icon" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                دسته بندی ها
            </div>
          </div>
          <div class="yt-link text-center">
            <a href="{{route('admin_cats')}}">
              <button type="button" class="btn btn-md btn-primary btn-custom" name="button"> <i class="fas fa-cog" aria-hidden="true"></i> مدیریت </button>
            </a>
            <a href="{{route('admin_acat')}}">
              <button type="button" class="btn btn-md btn-primary btn-custom" name="button"> <i class="fas fa-plus-circle" aria-hidden="true"></i> افزودن </button>
            </a>
          </div>
        </div>
    </div>
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fas fa-gamepad login-icon" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                بازی ها
            </div>
          </div>
          <div class="yt-link text-center">
            <a href="{{route('admin_games')}}">
              <button type="button" class="btn btn-md btn-primary btn-custom" name="button"> <i class="fas fa-cog" aria-hidden="true"></i> مدیریت </button>
            </a>
            <a href="{{route('admin_agame')}}">
              <button type="button" class="btn btn-md btn-primary btn-custom" name="button"> <i class="fas fa-plus-circle" aria-hidden="true"></i> افزودن </button>
            </a>
          </div>
        </div>
    </div>
  </div>

</div>
@endsection
