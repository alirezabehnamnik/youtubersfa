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
    <a href="{{route('admin_atag')}}" class="btn btn-md btn-success">
        افزودن
    </a>
    <hr>
    <table class="table table-hover table-bordered table-dark">
      <thead>
        <tr>
          <th> # </th>
          <th> نام </th>
          <th> دسته بندی </th>
          <th> وضعیت </th>
          <th> عملیات </th>
        </tr>
      </thead>
      <tbody>
        @foreach ($data as $v)
          <tr>
            <td> {{$v->id}} </td>
            <td> {{$v->name}} </td>
            <td> {{$v->Cat->name}} </td>
            <td class="text-{{$v->enabled == 1 ? 'success' : 'danger'}}"> {{$v->enabled == 1 ? 'فعال' : 'غیر فعال'}} </td>
            <td class="text-center">
              <a data-toggle="tooltip" data-placement="top" title="{{$v->enabled == 1 ? 'حذف' : 'فعال سازی'}}" href="{{route('admin_ttag', ['id' => $v->id, 'status' => $v->enabled])}}" class="btn btn-md btn-{{$v->enabled == 1 ? 'danger' : 'success'}}"> <i class="{{$v->enabled == 1 ? 'fas fa-trash' : 'fas fa-check'}}" aria-hidden="true"></i> </a>
              <a data-toggle="tooltip" data-placement="top" title="ویرایش" href="{{route('admin_etag', ['id' => $v->id])}}" target="_blank" class="btn btn-md btn-warning"> <i class="fas fa-edit" aria-hidden="true"></i> </a>
            </td>
          </tr>
        @endforeach
      </tbody>
    </table>
</div>
@endsection
