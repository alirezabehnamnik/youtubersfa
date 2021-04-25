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

          <a href="{{route('home')}}" target="_blank">
            <li class="side-item">
              <div class="side-icon">
                <i class="fas fa-desktop"></i>
              </div>
               صفحه اصلی سایت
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
      <main class="py-4">
        <div class="container-fluid" id="top-bar">
          <!-- Top bars -->
          <div class="top-bar">
            <div class="login-bar">
              <span class="login-btn ml-2"> {{Auth::user()->name}}, خوش آمدید. </span>
              <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form').submit();" class="login-btn">
                <i class="fas fa-power-off" aria-hidden="true"></i> &nbsp; خروج
              </a>
              <form id="logout-form" action="{{ route('admin_logout') }}" method="POST" style="display: none;">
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
