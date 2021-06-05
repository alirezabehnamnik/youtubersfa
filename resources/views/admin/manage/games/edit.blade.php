@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

  <div class="row justify-content-center">
      <div class="col-md-10">
          <div class="login">
              <div class="login-header">
                <i class="fas fa-gamepad login-icon" aria-hidden="true"></i>
                <br>
                <br>
                <span class="login-text"> ویرایش بازی </span>
                <hr>
              </div>
              <div class="login-body">
                <form method="POST" action="{{ route('admin_save_egame')}}" enctype="multipart/form-data">
                        @csrf
                        <br>

                        <input type="hidden" value="{{$data->id}}" name="id">

                        <div class="form-group row">
                            <label for="title" class="col-md-4 col-form-label text-md-right">{{ __('عنوان:') }}</label>

                            <div class="col-md-6">
                                <input id="title" type="text" value="{{$data->name}}" class="form-control" name="title" autocomplete="title">
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="tag" class="col-md-4 col-form-label text-md-right">{{ __('تگ:') }}</label>

                            <div class="col-md-6">
                                <input id="tag" type="text" value="{{$data->tag}}" class="form-control" name="tag" autocomplete="tag">
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="icon" class="col-md-4 col-form-label text-md-right">{{ __('تصویر:') }}</label>

                            <div class="col-md-6">
                              <img src="/images/games/icon/{{$data->tag}}.png" width="64">
                              <hr>
                              <input type="file" class="form-control" name="icon" id="icon" accept="image/png">
                            </div>
                        </div>

                        <hr>
                        <br>
                        <div class="form-group row mb-0">
                            <div class="col-md-12 text-center">
                                <button type="submit" class="btn btn-md btn-success">
                                    {{ __('ویرایش') }}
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
