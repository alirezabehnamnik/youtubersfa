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

    <a href="{{route('admin_cats')}}" class="btn btn-md btn-success"> مدیریت دسته بندی ها </a>
    <br>
    <br>
    <a href="{{route('admin_tags')}}" class="btn btn-md btn-success"> مدیریت تگ ها </a>

</div>
@endsection
