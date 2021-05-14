@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <table class="table table-hover table-bordered table-dark">
      <thead>
        <tr>
          <th> نام </th>
          <th> نام کاربری </th>
          <th> ایمیل </th>
          <th> کانال </th>
          <th> ویژه </th>
          <th> عملیات </th>
        </tr>
      </thead>
      <tbody>
        @foreach ($data as $v)
          <tr>
            <td> {{$v->name}} </td>
            <td> {{$v->username}} </td>
            <td> {{$v->email}} </td>
            <td>
              @if ($v->channel)
                <a href="https://youtube.com/channel/{{$v->channel}}"> مشاهده </a>
              @else
                <span class="text-danger"> ندارد! </span>
              @endif
            </td>
            <td>
              بله
            </td>
            <td class="text-center">
                <a href="{{route('admin_yt_utop', ['id' => $v->id])}}" class="btn btn-md btn-warning"> <i class="fas fa-caret-down" aria-hidden="true"></i> </a>
            </td>
          </tr>
        @endforeach

      </tbody>
    </table>
</div>
@endsection
