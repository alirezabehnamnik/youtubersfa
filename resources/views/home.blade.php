@extends('layouts.app')

@section('content')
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
