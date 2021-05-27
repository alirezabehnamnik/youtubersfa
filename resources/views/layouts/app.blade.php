<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="shortcut icon" href="{{ asset('images/ytfa.png') }}">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title> @yield('pageTitle') - {{ config('app.name', 'Laravel') }} </title>

    <!-- Scripts -->
    <script src="{{ asset('js/ckeditor/ckeditor.js') }}"></script>
    <script src="{{ asset('js/ckeditor/translations/fa.js') }}"></script>
    <script src="{{ asset('js/app.js') }}" defer></script>
    @yield('pagescript')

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

          <a href="{{route('en_home')}}">
            <li class="side-item {{ Request::is('en') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fab fa-youtube"></i>
              </div>
               کانال های انگلیسی زبان
            </li>
          </a>

          <a href="#">
            <li class="side-item {{ Request::is('store') ? 'active' : '' }}">
              <div class="side-icon">
                <i class="fas fa-shopping-cart"></i>
              </div>
               فروشگاه (به زودی)
            </li>
          </a>

          @if (Auth::user())
            <hr>

            <a href="{{route('profile')}}">
              <li class="side-item {{ Request::is('profile') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-user-cog"></i>
                </div>
                 تنظیمات کاربری
              </li>
            </a>

            <a href="{{route('ticket')}}">
              <li class="side-item {{ Request::is('ticket') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="far fa-envelope"></i>
                </div>
                 سیستم پشتیبانی
              </li>
            </a>

            <a href="{{route('yt_channel')}}">
              <li class="side-item {{ Request::is('profile/channel/edit') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-cog"></i>
                </div>
                 مدیریت کانال
              </li>

            <a href="{{route('upload')}}">
              <li class="side-item {{ Request::is('profile/video/upload') ? 'active' : '' }}">
                <div class="side-icon">
                  <i class="fas fa-cloud-upload-alt"></i>
                </div>
                 آپلود ویدئو
              </li>
            </a>

            @if (Auth::user() && !Auth::user()->access_token)
              <div class="search-bar">
                <a href="{{route('auth')}}" class="btn btn-md btn-primary"> <i class="fab fa-google" aria-hidden="true"></i> اتصال به حساب گوگل </a>
              </div>
            @endif

          @endif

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
            <div class="top-bar row">
              <div class="col-sm-6 search-bar">
                @if (request()->path() == '/' || request()->path() == 'en' || request()->path() == 's')
                  @if (request()->path() == 'en')
                    <form class="form-inline" method="GET" action="{{ route('en_search')}}">
                  @else
                    <form class="form-inline" method="GET" action="{{ route('search')}}">
                  @endif
                    <input class="search-field" name="search" type="text" placeholder="جستجو..." aria-label="جستجو"
                    @if (request()->get('search'))
                    @php
                    $req = request()->get('search');
                    @endphp
                    value="{{$req}}"
                    @endif
                    />
                    @if (request()->get('search'))
                      <div class="remove-search">
                        @if (request()->path() == 'en/s')
                          <a href="{{route('en_home')}}">
                        @else
                          <a href="{{route('home')}}">
                        @endif
                          <i class="fas fa-times" aria-hidden="true"></i>
                        </a>
                      </div>
                    @endif
                  </form>
                @endif
              </div>
              <div class="col-sm-6 login-bar">
                @if (Auth::user())
                  @if (Auth::user()->vip_id)
                    <span class="login-btn ml-2 vip-bar {{Auth::user()->Vip->title}} " data-toggle="tooltip" data-placement="top" title="سطح اکانت">
                      {{Auth::user()->Vip->name}}
                    </span>
                  @else
                    <span class="login-btn ml-2 vip-bar " data-toggle="tooltip" data-placement="top" title="سطح اکانت">
                       معمولی
                    </span>
                  @endif
                  <span class="login-btn ml-2">
                      {{Auth::user()->name}}
                    , خوش آمدید. </span>
                  <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form').submit();" class="login-btn">
                    <i class="fas fa-power-off" aria-hidden="true"></i> &nbsp; خروج
                  </a>
                  <form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
                      @csrf
                  </form>
                @else
                  <a href="{{route('register')}}" class="login-btn" style="margin-left: 5px;">
                    <i class="fas fa-user-plus" aria-hidden="true"></i> &nbsp; ثبت نام
                  </a>
                  <a href="{{route('login')}}" class="login-btn">
                    <i class="fas fa-user-alt" aria-hidden="true"></i> &nbsp; ورود
                  </a>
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
