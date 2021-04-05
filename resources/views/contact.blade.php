@extends('layouts.app')

@section('assets')
    <style media="screen">
      .footer {
        display: none;
      }
    </style>
@endsection

@section('content')
<div class="container" style="color:#FFF;font-size:16px;">

  <h3> تماس با مدیریت سایت </h3>
  <hr>
  <div class="row">
    <div class="col-md-2 col-sm-6 text-center">
      تماس از طریق تلگرام
      <br>
      <br>
      <a href="https://t.me/reysin_admin" target="_blank" style="font-size: 34px;color:#1d91c2;"> <i class="fab fa-telegram" aria-hidden="true"></i> </a>
      <br>
      <small> Reysin_Admin@ </small>
    </div>
    <div class="col-md-2 col-sm-6 text-center">
      تماس از طریق دیسکورد
      <br>
      <br>
      <a href="https://discord.com/users/201378229158674435" target="_blank" style="font-size: 34px;color:#6e85d3;"> <i class="fab fa-discord" aria-hidden="true"></i> </a>
      <br>
      <small> Kash#6667 </small>
    </div>
  </div>

</div>
@endsection
