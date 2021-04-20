<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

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
      <div class="sidebar">
        <div class="sidebar-logo">
           YoutuberFa <img src="/images/ytfa.png" width="32" alt="">
        </div>
        <hr>
        <div class="sidebar-tabs">

          <a href="{{route('home')}}">
            <li class="side-item {{ Request::is('/') || Request::is('s') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-home"></i>
              </div>
               صفحه اصلی
            </li>
          </a>

          <a href="{{route('request')}}">
            <li class="side-item {{ Request::is('request') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-plus"></i>
              </div>
               ثبت کانال
             </li>
          </a>

          <a href="{{route('contact')}}">
            <li class="side-item {{ Request::is('contactus') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-phone"></i>
              </div>
               تماس با ما
            </li>
          </a>

        </div>
        <div class="footer">
          <div class="cpr">
            تمامی حقوق برای تیم
              <a href="#"> ReySin </a>
            محفوظ می باشد.
          </div>
        </div>
      </div>

        <main class="py-4" style="margin-right: 15%;">
            @yield('content')
        </main>


    </div>
</body>
</html>
