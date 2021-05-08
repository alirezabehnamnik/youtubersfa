<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="shortcut icon" href="{{ asset('images/ytfa.png') }}">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>

    <!-- Scripts -->
    <script src="{{ asset('js/app.js') }}" defer></script>

    <!-- Fonts -->
    <link rel="dns-prefetch" href="//fonts.gstatic.com">
    <link href="https://fonts.googleapis.com/css?family=Nunito" rel="stylesheet">

    <!-- Styles -->
    <link href="{{ asset('css/app.css') }}" rel="stylesheet">

     @yield('assets')

</head>
<body>
    <div id="app">
      <div class="collapse-sidenav out-nav" style="z-index: 8;">
        <i class="fas fa-outdent" aria-hidden="true"></i>
      </div>
      <div class="sidebar">
        <div class="collapse-sidenav out-nav">
          <i class="fas fa-indent" aria-hidden="true"></i>
        </div>
        <div class="sidebar-logo">
           YoutuberFa <img src="/images/ytfa.png" width="32" alt="">
        </div>
        <hr>
        <div class="sidebar-tabs">

          <a href="{{route('home')}}">
            <li class="side-item">
              <div class="side-icon">
                <i class="fas fa-home"></i>
              </div>
               صفحه اصلی سایت
            </li>
          </a>

          <a href="{{route('profile')}}">
            <li class="side-item {{ Request::is('profile') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-user-cog"></i>
              </div>
               ویرایش اطلاعات
            </li>
          </a>

          <a href="{{route('yt_channel')}}">
            <li class="side-item {{ Request::is('profile/channel/edit') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-cog"></i>
              </div>
               مدیریت کانال
            </li>
          </a>

          <a href="{{route('upload')}}">
            <li class="side-item {{ Request::is('profile/video/upload') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-cloud-upload-alt"></i>
              </div>
               آپلود ویدئو/Upload
            </li>
          </a>

        </div>
        <div class="footer">

          <div class="patch-note">
            {{$data->version}}
          </div>

          <div class="cpr">
            تمامی حقوق برای تیم
              <a href="#"> ReySin </a>
            محفوظ می باشد.
          </div>
        </div>
      </div>
      <main class="py-4 blk">
        <div class="container-fluid" id="top-bar">
          <!-- Top bars -->
          <div class="top-bar">
              @if (Auth::user() && !Auth::user()->access_token)
                <div class="search-bar">
                  <a href="{{route('auth')}}" class="btn btn-md btn-primary"> <i class="fab fa-google" aria-hidden="true"></i> اتصال به حساب گوگل </a>
                </div>
              @endif
            <div class="login-bar">
              <span class="login-btn ml-2"> {{Auth::user()->name}}, خوش آمدید. </span>
              <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form').submit();" class="login-btn">
                <i class="fas fa-power-off" aria-hidden="true"></i> &nbsp; خروج
              </a>
              <form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
                  @csrf
              </form>
            </div>
          </div>
          <hr>
        </div>

        @yield('content')
      </main>

    </div>
</body>
</html>
