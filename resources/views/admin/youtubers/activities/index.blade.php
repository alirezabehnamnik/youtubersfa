@extends('layouts.admin')

@section('content')
<div class="container">

  <ul class="nav nav-tabs justify-content-center" role="tablist">
    <li class="nav-item">
      <a class="nav-link active" data-toggle="tab" href="#channel" role="tab">
          <i class="fab fa-youtube" aria-hidden="true"></i> کانال - {{count($channel)}}
      </a>
    </li>
    <li class="nav-item">
      <a class="nav-link" data-toggle="tab" href="#activities" role="tab">
          <i class="fas fa-history" aria-hidden="true"></i> فعالیت ها - {{count($activities)}}
      </a>
    </li>
    <li class="nav-item">
      <a class="nav-link" data-toggle="tab" href="#video" role="tab">
          <i class="fas fa-play" aria-hidden="true"></i> ویدئو - {{count($video)}}
      </a>
    </li>
  </ul>
  <div class="card-body">
    <!-- Tab panes -->
    <div class="tab-content text-center">
      <div class="tab-pane active" id="channel" role="tabpanel">
        @include('admin.youtubers.activities.tabs.channel')
      </div>
      <div class="tab-pane" id="activities" role="tabpanel">
        @include('admin.youtubers.activities.tabs.activities')
      </div>
      <div class="tab-pane" id="video" role="tabpanel">
        @include('admin.youtubers.activities.tabs.video')
      </div>
    </div>
  </div>

</div>
@endsection
