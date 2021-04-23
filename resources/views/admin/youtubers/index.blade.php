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

    <div class="">
      <ul class="nav nav-tabs justify-content-center" role="tablist">
        <li class="nav-item">
          <a class="nav-link active" data-toggle="tab" href="#fa" role="tab">
             یوتوبر های ایرانی
          </a>
        </li>
        <li class="nav-item">
          <a class="nav-link" data-toggle="tab" href="#en" role="tab">
            یوتوبر های خارجی
          </a>
        </li>
      </ul>
    </div>
    <div class="card-body">
      <!-- Tab panes -->
      <div class="tab-content">
        <div class="tab-pane active" id="fa" role="tabpanel">
          <table class="table table-hover table-bordered table-dark">
            <thead>
              <tr>
                <th> عنوان </th>
                <th> دنبال کنندگان </th>
                <th> بازدید ها </th>
                <th> لینک </th>
                <th> پرطرفدار </th>
                <th> ویژه </th>
                <th> تاریخ ثبت </th>
                <th> عملیات </th>
              </tr>
            </thead>
            <tbody>
                @include('admin.youtubers.tables.fa')
            </tbody>
          </table>
        </div>
        <div class="tab-pane" id="en" role="tabpanel">
          <table class="table table-hover table-bordered table-dark">
            <thead>
              <tr>
                <th> عنوان </th>
                <th> دنبال کنندگان </th>
                <th> بازدید ها </th>
                <th> لینک </th>
                <th> پرطرفدار </th>
                <th> ویژه </th>
                <th> تاریخ ثبت </th>
                <th> عملیات </th>
              </tr>
            </thead>
            <tbody>
                @include('admin.youtubers.tables.en')
            </tbody>
          </table>
        </div>
      </div>
    </div>

</div>
@endsection
