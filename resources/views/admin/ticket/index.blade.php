@extends('layouts.admin')

@section('pageTitle', 'تیکت های من')

@section('content')
<div class="container">

  @include('layouts.alert')

  <a href="{{route('admin_ticket_new')}}" class="btn btn-md btn-primary"> <i class="fas fa-plus" aria-hidden="true"></i> ایجاد تیکت </a>
  <hr>
  <div class="col-sm-12 search-bar">
    <form class="form-inline" method="GET" action="{{ route('admin_ticket_search', ['status' => $status])}}">
      <input class="search-field" name="search" type="text" placeholder="جستجو..." aria-label="جستجو" value="{{ request()->get('search') }}"/>
      @if (request()->get('search'))
        <div class="remove-search">
          <a href="{{route('ticket')}}">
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
        <th> عنوان </th>
        <th> کاربر </th>
        <th> بخش </th>
        <th> وضعیت </th>
        <th> بروزرسانی در </th>
        <th> تاریخ </th>
        <th> عملیات </th>
      </tr>
    </thead>
    <tbody>
      @foreach ($data as $v)
        <tr>
          <td> {{$v->title}} </td>
          <td> {{$v->User->username}} </td>
          <td> {{$v->Department->name}} </td>
          <td class="text-center">
            @include('ticket.pages.statuses')
          </td>
          <td style="direction: ltr" class="text-left"> {{jdate($v->updated_at)->format('Y/m/d H:i:s')}} </td>
          <td style="direction: ltr" class="text-left"> {{jdate($v->created_at)->format('Y/m/d H:i:s')}} </td>
          <td class="text-center">
              <a href="{{route('admin_ticket_show', ['id' => $v->id])}}" class="btn btn-md btn-primary"> <i class="fas fa-eye" aria-hidden="true"></i> مشاهده </a>
          </td>
        </tr>
      @endforeach
    </tbody>
  </table>
  {{$data->links()}}
</div>
@endsection
