@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

    <div class="table-responsive-md">
      <table class="table table-hover table-bordered table-dark">
        <thead>
          <tr>
            <th> # </th>
            <th> نام </th>
            <th> تگ </th>
            <th> تصویر </th>
            <th> وضعیت </th>
            <th> عملیات </th>
          </tr>
        </thead>
        <tbody>
          @foreach ($data as $v)
            <tr>
              <td> {{$v->id}} </td>
              <td> {{$v->name}} </td>
              <td> {{$v->tag}} </td>
              <td> <img src="/images/games/icon/{{$v->tag}}.png" width="48"> </td>
              <td class="text-{{$v->enabled == 1 ? 'success' : 'danger'}}"> {{$v->enabled == 1 ? 'فعال' : 'غیر فعال'}} </td>
              <td class="text-center">
                <a data-toggle="tooltip" data-placement="top" title="{{$v->enabled == 1 ? 'حذف' : 'فعال سازی'}}" href="{{route('admin_tgame', ['id' => $v->id, 'status' => $v->enabled])}}" class="btn btn-md btn-{{$v->enabled == 1 ? 'danger' : 'success'}}"> <i class="{{$v->enabled == 1 ? 'fas fa-trash' : 'fas fa-check'}}" aria-hidden="true"></i> </a>
                <a data-toggle="tooltip" data-placement="top" title="ویرایش" href="{{route('admin_egame', ['id' => $v->id])}}" target="_blank" class="btn btn-md btn-warning"> <i class="fas fa-edit" aria-hidden="true"></i> </a>
              </td>
            </tr>
          @endforeach
        </tbody>
      </table>
    </div>
    {{$data->links()}}
</div>
@endsection
