@extends('layouts.admin')

@section('pageTitle', 'آپلود')

@section('content')

<div class="container" style="color: #FFF;">

  @include('layouts.alert')

  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="fas fa-medal login-icon" aria-hidden="true" style="padding: 32px 25px;"></i>
          <br>
          <br>
          <span class="login-text"> مدیریت سطح اکانت کاربر </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('admin_save_edit_vip') }}" enctype="multipart/form-data">
              @csrf
              <input type="hidden" name="user_id" value="{{$data->id}}">

              <div class="form-group row">
                  <label for="vip_id" class="col-md-2 col-form-label text-md-right">{{ __(' سطح حساب ') }}</label>

                  <div class="col-md-9">
                    <select class="form-control @error('vip_id') is-invalid @enderror" id="vip_id" name="vip_id">
                      <option value="0" {{!$data->vip_id ? 'selected' : ''}}> معمولی </option>
                      @foreach ($ranks as $v)
                      <option value="{{$v->id}}" {{$v->id == $data->vip_id ? 'selected' : ''}}>{{$v->name}}</option>
                      @endforeach
                    </select>

                    @error('vip_id')
                      <span class="invalid-feedback" role="alert">
                          <strong>{{ $message }}</strong>
                      </span>
                    @enderror
                  </div>
              </div>

              <hr>
              <div class="form-group row mb-0">
                  <div class="col-md-6 offset-md-4">
                      <button type="submit" class="btn btn-success">
                        <i class="fas fa-cloud-upload-alt" aria-hidden="true"></i> {{ __('بارگذاری') }}
                      </button>
                  </div>
              </div>
          </form>
        </div>
      </div>
    </div>
  </div>


</div>

@endsection
