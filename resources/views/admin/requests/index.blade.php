@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <table class="table table-hover table-responsive-md table-bordered table-dark">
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
    {{$data->links()}}
</div>
@endsection
