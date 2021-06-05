@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <div class="col-sm-12 search-bar">
      <form class="form-inline" method="GET" action="{{ route('admin_users_search')}}">
        <input class="search-field" name="search" type="text" placeholder="جستجو..." aria-label="جستجو" value="{{ request()->get('search') }}"/>
        @if (request()->get('search'))
          <div class="remove-search">
            <a href="{{route('admin_users')}}">
              <i class="fas fa-times" aria-hidden="true"></i>
            </a>
          </div>
        @endif
      </form>
    </div>
    <hr>
    <table class="table table-hover table-responsive-md table-bordered table-dark">
      <thead>
        <tr>
          <th> نام </th>
          <th> نام کاربری </th>
          <th> ایمیل </th>
          <th> کانال </th>
          <th> سطح اکانت </th>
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
                <span> ندارد! </span>
              @endif
            </td>
            <td class="{{$v->vip_id ? 'vip-bar '.$v->Vip->title : ''}}">
              @if ($v->vip_id){{$v->Vip->name}} @else معمولی @endif
            </td>
            <td class="text-center">
                <a href="{{route('admin_edit_vip', ['id' => $v->id])}}" class="btn btn-md btn-success"> <i class="fas fa-medal" aria-hidden="true"></i> </a>
            </td>
          </tr>
        @endforeach
      </tbody>
    </table>
    {{$data->links()}}
</div>
@endsection
