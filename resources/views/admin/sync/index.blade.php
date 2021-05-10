@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <a href="{{route('admin_sync_start')}}" class="btn btn-md btn-success"> شروع همگامسازی </a>

    <a href="{{route('admin_activity_sync_start')}}" class="btn btn-md btn-warning"> شروع همگامسازی آخرین فعالیت ها </a>

</div>
@endsection
