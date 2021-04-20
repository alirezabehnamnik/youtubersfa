@extends('layouts.admin')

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

    <a href="{{route('admin_sync_start')}}" class="btn btn-md btn-success"> شروع همگامسازی </a>

    <a href="{{route('admin_activity_sync_start')}}" class="btn btn-md btn-warning"> شروع همگامسازی آخرین فعالیت ها </a>

</div>
@endsection
