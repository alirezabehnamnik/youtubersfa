@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <a href="{{route('admin_cats')}}" class="btn btn-md btn-success"> مدیریت دسته بندی ها </a>
    <br>
    <br>
    <a href="{{route('admin_tags')}}" class="btn btn-md btn-success"> مدیریت تگ ها </a>
    <br>
    <br>
    <a href="{{route('admin_users')}}" class="btn btn-md btn-success"> مدیریت کاربران </a>

</div>
@endsection
