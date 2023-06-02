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

      <div class="sidebar">

        <div class="sidebar-logo">
           YoutuberFa <img src="/images/ytfa.png" width="32" alt="">
        </div>
        <hr class="v2">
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

            <li class="side-item collapse-li {{ Request::is('ticket*') ? 'active' : '' }}" id="ticket-btn" style="cursor: pointer;" data-toggle="collapse" data-target="#ticket">
              <div class="side-icon">
                <i class="far fa-envelope" aria-hidden="true"></i>
              </div>
               تیکت پشتیبانی
            </li>
            <div class="nav-list collapse" id="ticket">
              <a href="{{route('ticket')}}">
                <li class="side-item {{ Request::is('ticket') ? 'active' : '' }}" style="padding-right:15%;">
                  <i class="fas fa-question" aria-hidden="true"></i> تیکت های من
                </li>
              </a>
              <a href="{{route('ticket_new')}}">
                <li class="side-item {{ Request::is('ticket/create') ? 'active' : '' }}" style="padding-right:15%;">
                  <i class="fas fa-plus" aria-hidden="true"></i> تیکت جدید
                </li>
              </a>
            </div>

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

              <a href="{{route('auth')}}">
                <li class="side-item bg-primary">
                  <div class="side-icon">
                    <i class="fab fa-google"></i>
                  </div>
                   اتصال به حساب گوگل
                </li>
              </a>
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

            <!-- Mobile Header -->
            <div class="top-bar-mobile row">
              <div class="col-12">

                <!-- Sidebar Toggle Icon -->
                <div class="collapse-sidenav out-nav" style="z-index: 8;">
                  <i class="fas fa-bars" aria-hidden="true"></i>
                </div>

                @if (Auth::user())
                  <!-- Logout Icon -->
                  <a class="login-btn-mobile" data-toggle="modal" data-target="#exampleModalCenter">
                    <i class="fas fa-power-off" aria-hidden="true"></i>
                  </a>

                  <div class="modal fade" id="exampleModalCenter" tabindex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered" role="document">
                      <div class="modal-content">
                        <div class="modal-body">
                          می خواهید از حساب کاربری خود خارج شوید؟
                        </div>
                        <div class="modal-footer text-center">
                          <button type="button" class="btn btn-danger" data-dismiss="modal"> خیر </button>
                          <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form').submit();" class="btn btn-success">
                            خروج
                          </a>
                          <form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
                              @csrf
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                @endif
                <!-- User Info Icon -->
                <div class="login-btn-mobile" type="button" data-toggle="collapse" data-target="#userInfoMobile" aria-expanded="false" aria-controls="userInfoMobile">
                  <i class="fas fa-user"></i>
                </div>
                <!-- Search Icon -->
                @if (request()->path() == '/' || request()->path() == 'en' || request()->path() == 's')
                  <div class="login-btn-mobile" type="button" data-toggle="collapse" data-target="#searchBarMobile" aria-expanded="false" aria-controls="searchBarMobile">
                    <i class="fas fa-search"></i>
                  </div>
                @endif


                <div class="clearfix"></div>
                <div class="search-bar collapse" id="searchBarMobile">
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

                <div class="login-bar collapse" id="userInfoMobile" style="text-align: right;padding: 15px 0px;">
                  @if (Auth::user())
                    <span class="login-btn ml-2">
                        {{Auth::user()->name}}
                      , خوش آمدید. </span>
                      <hr style="border-color: rgba(0,0,0,0);">
                    @if (Auth::user()->vip_id)
                      <span class="login-btn ml-2 vip-bar {{Auth::user()->Vip->title}} " data-toggle="tooltip" data-placement="top" title="سطح اکانت">
                        {{Auth::user()->Vip->name}}
                      </span>
                    @else
                      <span class="login-btn ml-2 vip-bar " data-toggle="tooltip" data-placement="top" title="سطح اکانت">
                         معمولی
                      </span>
                    @endif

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
            </div>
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
                  <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form-mobile').submit();" class="login-btn">
                    <i class="fas fa-power-off" aria-hidden="true"></i> &nbsp; خروج
                  </a>
                  <form id="logout-form-mobile" action="{{ route('logout') }}" method="POST" style="display: none;">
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
