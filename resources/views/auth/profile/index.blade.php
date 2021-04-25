@extends('layouts.profile')

@section('content')

<div class="container">
  <div class="col-12">
    {{Auth::user()->name}} خوش آمدید.
  </div>
  <hr>
  <a href="{{route('auth')}}" class="btn btn-md btn-primary"> اتصال به حساب گوگل </a>
</div>

@endsection
