@extends('layouts.app')

@section('pageTitle', 'تماس با ما')

@section('content')
<div class="container" style="color:#FFF;font-size:16px;">

  <h3> تماس با مدیریت سایت </h3>
  <div class="row">
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fab fa-telegram-plane login-icon login-icon-cnt" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                @Reysin_Admin
            </div>
          </div>
          <div class="yt-link text-center">
            <a href="https://t.me/reysin_admin" target="_blank">
              <button type="button" class="btn btn-md btn-danger btn-custom" style="width:50%;" name="button"> <i class="fas fa-comment" aria-hidden="true"></i> ارسال پیام </button>
            </a>
          </div>
        </div>
    </div>
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fab fa-discord login-icon login-icon-cnt" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                Kash#6667
            </div>
          </div>
          <div class="yt-link text-center">
            <a href="https://discord.com/users/201378229158674435" target="_blank">
              <button type="button" class="btn btn-md btn-danger btn-custom" style="width:50%;" name="button"> <i class="fas fa-comment" aria-hidden="true"></i> ارسال پیام </button>
            </a>
          </div>
        </div>
    </div>
    <div class="col-md-4 col-sm-6">
        <div class="box-dark contact-box">
          <div class="yt-image">
            <i class="fab fa-instagram login-icon login-icon-cnt" aria-hidden="true"></i>
          </div>
          <br>
          <div class="yt-text">
            <div class="yt-name">
                @YouTuberFa_ir
            </div>
          </div>
          <div class="yt-link text-center">
            <a href="https://www.instagram.com/youtuberfa_ir/" target="_blank">
              <button type="button" class="btn btn-md btn-danger btn-custom" style="width:50%;" name="button"> <i class="fas fa-eye" aria-hidden="true"></i> مشاهده </button>
            </a>
          </div>
        </div>
    </div>

  </div>

</div>
@endsection
