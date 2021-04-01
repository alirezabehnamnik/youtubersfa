@extends('layouts.admin')

@section('assets')
    <style media="screen">
      .footer {
        display: none;
      }
    </style>
@endsection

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
    <table class="table table-hover table-bordered table-dark">
      <thead>
        <tr>
          <th> # </th>
          <th> لینک </th>
          <th> تاریخ ثبت </th>
          <th> عملیات </th>
        </tr>
      </thead>
      <tbody>
        @foreach ($data as $v)
          <tr>
            <td> {{$v->id}} </td>
            <td> <a href="https://youtube.com/channel/{{$v->url}}" target="_blank"> مشاهده </a> </td>
            <td> {{$v->created_at}} </td>
            <td class="text-center">
              <a href="{{route('admin_approve_request', ['url' => $v->url])}}" class="btn btn-md btn-success"> <i class="fas fa-check" aria-hidden="true"></i> </a>
              <a href="{{route('admin_reject_request', ['url' => $v->url])}}" class="btn btn-md btn-danger"> <i class="fas fa-times" aria-hidden="true"></i> </a>
            </td>
          </tr>
        @endforeach
      </tbody>
    </table>
</div>
@endsection
