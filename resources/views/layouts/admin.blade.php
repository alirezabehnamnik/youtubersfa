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
    <script src="{{ asset('js/ckeditor/ckeditor.js') }}"></script>
    <script src="{{ asset('js/ckeditor/translations/fa.js') }}"></script>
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
      @if (Auth::guard('admins')->user())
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

            <a href="{{route('home')}}" target="_blank">
              <li class="side-item">
                <div class="side-icon">
                  <i class="fas fa-desktop"></i>
                </div>
                 صفحه اصلی سایت
              </li>
            </a>

            <a href="{{route('admin_manage')}}">
              <li class="side-item {{Request::is('admin/manage') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-cog"></i>
                </div>
                 مدیریت
              </li>
            </a>

            <a href="{{route('admin_yt_fa')}}">
              <li class="side-item {{ Request::is('admin/youtubers') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-list"></i>
                </div>
                 لیست کانال های فارسی
               </li>
            </a>

            <a href="{{route('admin_yt_en')}}">
              <li class="side-item {{ Request::is('admin/youtubers/en') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-list"></i>
                </div>
                 لیست کانال ها خارجی
               </li>
            </a>

            <li class="side-item collapse-li" style="cursor: pointer;" data-toggle="collapse" data-target="#ticket">
              <div class="side-icon">
                <i class="far fa-envelope" aria-hidden="true"></i>
              </div>
               تیکت پشتیبانی
            </li>
            <div class="nav-list collapse" id="ticket">
              <a href="{{route('admin_ticket', ['status' => 'all'])}}">
                <li class="side-item" style="padding-right:15%;">
                  <i class="fas fa-question" aria-hidden="true"></i> همه تیکت ها
                </li>
              </a>
              <a href="{{route('admin_ticket', ['status' => 'pending'])}}">
                <li class="side-item" style="padding-right:15%;">
                  <i class="fas fa-question" aria-hidden="true"></i> درانتظار پاسخ
                </li>
              </a>
              <a href="{{route('admin_ticket', ['status' => 'answered'])}}">
                <li class="side-item" style="padding-right:15%;">
                  <i class="fas fa-plus" aria-hidden="true"></i> تیکت های پاسخ داده شده
                </li>
              </a>
              <a href="{{route('admin_ticket', ['status' => 'closed'])}}">
                <li class="side-item" style="padding-right:15%;">
                  <i class="fas fa-plus" aria-hidden="true"></i> تیکت های بسته شده
                </li>
              </a>
            </div>

            <a href="{{route('admin_requests')}}">
              <li class="side-item {{ Request::is('admin/requests') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-plus"></i>
                </div>
                 درخواست ها
              </li>
            </a>

            <a href="{{route('admin_sync')}}">
              <li class="side-item {{ Request::is('admin/sync') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-sync-alt"></i>
                </div>
                 همگامسازی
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
      @endif

      <main class="py-4 {{Auth::guard('admins')->user() ? 'blk' : ''}}">

        <div class="container-fluid" id="top-bar">
          <!-- Top bars -->
          <div class="top-bar">
            <div class="login-bar">
              @if (Auth::guard('admins')->user())
              <span class="login-btn ml-2"> {{Auth::guard('admins')->user()->name}}, خوش آمدید. </span>
              <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form').submit();" class="login-btn">
                <i class="fas fa-power-off" aria-hidden="true"></i> &nbsp; خروج
              </a>
              <form id="logout-form" action="{{ route('admin_logout') }}" method="POST" style="display: none;">
                  @csrf
              </form>
              @endif
            </div>
          </div>
          <hr>
        </div>

        @yield('content')
      </main>

    </div>
</body>
</html>
