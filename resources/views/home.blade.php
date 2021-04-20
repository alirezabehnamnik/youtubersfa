@extends('layouts.app')

@section('content')
<div class="container-fluid">
  <!-- Top bars -->
  <div class="top-bar">
    <div class="search-bar">
      <form class="form-inline" method="GET" action="{{ route('search')}}">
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
            <a href="{{route('home')}}"> <i class="fas fa-times" aria-hidden="true"></i> </a>
          </div>
        @endif
      </form>
    </div>
    <div class="login-bar">
      @if (Auth::user())
      <span class="login-btn ml-2"> {{Auth::user()->name}}, خوش آمدید. </span>
      <a href="{{route('logout')}}" onclick="event.preventDefault();document.getElementById('logout-form').submit();" class="login-btn">
        <i class="fas fa-power-off" aria-hidden="true"></i> &nbsp; خروج
      </a>
      <form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
          @csrf
      </form>
      @else
      <a href="{{route('login')}}" class="login-btn">
        <i class="fas fa-user-alt" aria-hidden="true"></i> &nbsp; ورود
      </a>
      @endif
    </div>
    <hr>
  </div>
</div>
<div class="container">
  <!-- Main Body -->
  <div class="">
    <ul class="nav nav-tabs justify-content-center" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" data-toggle="tab" href="#home" role="tab">
          @if (request()->get('search'))
            <i class="fas fa-search" aria-hidden="true"></i> نتیجه جستجو
          @else
            <i class="fab fa-youtube" aria-hidden="true"></i> تمامی کانال ها
          @endif
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" data-toggle="tab" href="#profile" role="tab">
          <i class="fas fa-crown" aria-hidden="true"></i> پرطرفدار ها
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" data-toggle="tab" href="#messages" role="tab">
          <i class="fas fa-star" aria-hidden="true"></i> پیشنهادات سایت
        </a>
      </li>
    </ul>
  </div>
  <div class="card-body">
    <!-- Tab panes -->
    <div class="tab-content text-center">
      <div class="tab-pane active" id="home" role="tabpanel">
        @include('pages.main.all')
      </div>
      <div class="tab-pane" id="profile" role="tabpanel">
        @include('pages.main.top')
      </div>
      <div class="tab-pane" id="messages" role="tabpanel">
        @include('pages.main.vip')
      </div>
    </div>
  </div>
</div>
@endsection
