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
        <nav class="navbar navbar-expand-md navbar-dark bg-dark shadow-sm nv-dark">
            <div class="container">
                <a class="navbar-brand" href="{{ url('/') }}">
                     {{ config('app.name', 'Laravel') }} <img src="/images/ytfa.png" width="32" alt="">
                </a>
                <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="{{ __('Toggle navigation') }}">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <!-- Left Side Of Navbar -->
                    <ul class="navbar-nav ml-auto">
                      <li class="nav-item active">
                        <a class="nav-link" href="{{route('request')}}"><i class="fas fa-plus"></i> ثبت کانال </a>
                      </li>
                      <li class="nav-item active">
                        <a class="nav-link" href="{{route('contact')}}"><i class="fas fa-phone"></i> تماس با ما </a>
                      </li>
                    </ul>
                </div>
                <form class="form-inline" method="GET" action="{{ route('search')}}">
                  <input class="form-control ml-sm-2" name="search" type="جستجو" placeholder="جستجو" aria-label="جستجو"
                  @if (request()->get('search'))
                  @php
                  $req = request()->get('search');
                  @endphp
                  value="{{$req}}"
                  @endif
                  >
                  <button class="btn btn-outline-success my-2 my-sm-2" type="submit">جستجو</button>
                </form>
            </div>
        </nav>

        <main class="py-4">
            @yield('content')
        </main>

        <div class="footer">
          <div class="cpr">
            تمامی حقوق برای تیم
              <a href="#"> ReySin </a>
            محفوظ می باشد.
          </div>
        </div>
    </div>
</body>
</html>
