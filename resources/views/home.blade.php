@extends('layouts.app')

@if (request()->path() == 'en' || request()->path() == 'en/s')
  @section('pageTitle', 'کانال های خارجی')
@else
  @section('pageTitle', 'صفحه اصلی')
@endif

@section('content')
<div class="container">
  @if(session()->has('message'))
    <div class="col-md-12">
      <div class="alert alert-success">
          <i class="far fa-check-circle" aria-hidden="true"></i> {{ session()->get('message') }}
      </div>
    </div>
    <br>
  @endif
  @if(session()->has('error'))
    <div class="col-md-12">
      <div class="alert alert-danger">
          <i class="fas fa-exclamation-circle" aria-hidden="true"></i> {{ session()->get('error') }}
      </div>
    </div>
    <br>
  @endif
  <!-- Main Body -->
  <div class="">
    <ul class="nav nav-tabs justify-content-center" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" data-toggle="tab" href="#all" role="tab">
          @if (request()->get('search'))
            <i class="fas fa-search" aria-hidden="true"></i> نتیجه جستجو
          @else
            <i class="fab fa-youtube" aria-hidden="true"></i> تمامی کانال ها
          @endif
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" data-toggle="tab" href="#top" role="tab">
          <i class="fas fa-crown" aria-hidden="true"></i> پرطرفدار ها
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" data-toggle="tab" href="#vip" role="tab">
          <i class="fas fa-star" aria-hidden="true"></i> پیشنهادات سایت
        </a>
      </li>
      @if (Auth::user() && isset(Auth::user()->favorites))
        <li class="nav-item">
          <a class="nav-link" data-toggle="tab" href="#fav" role="tab">
            <i class="fas fa-heart" aria-hidden="true"></i> کانال های مورد علاقه
          </a>
        </li>
      @endif
    </ul>
  </div>
  <div class="card-body">
    <!-- Tab panes -->
    <div class="tab-content text-center">
      <div class="tab-pane active" id="all" role="tabpanel">
        @include('pages.main.all')
      </div>
      <div class="tab-pane" id="top" role="tabpanel">
        @include('pages.main.top')
      </div>
      <div class="tab-pane" id="vip" role="tabpanel">
        @include('pages.main.vip')
      </div>
      @if (Auth::user() && isset(Auth::user()->favorites))
        <div class="tab-pane" id="fav" role="tabpanel">
          @include('pages.main.favorites')
        </div>
      @endif
    </div>
  </div>
</div>
@endsection
