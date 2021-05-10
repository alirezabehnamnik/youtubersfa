@extends('layouts.app')

@section('pageTitle', 'مدیریت کانال')

@section('content')

<div class="container" style="color: #FFF;">

  @include('layouts.alert')

  <div class="row">
    <div class="col-12">
      <h4> <span> <i class="fas fa-cog" aria-hidden="true"></i> مدیریت کانال </span> </h4>
      <hr>
      <div class="profile-form">
        <form method="POST" action="{{ route('yt_save_channel') }}">
            @csrf

            <div class="form-group row">
                <label for="title" class="col-md-2 col-form-label text-md-right">{{ __('نام کانال') }}</label>

                <div class="col-md-6">
                  <input value="{{$data->title}}" type="text" class="form-control" disabled>
                </div>
            </div>

            <div class="form-group row">
                <label for="desc" class="col-md-2 col-form-label text-md-right">{{ __('توضیحات') }}</label>

                <div class="col-md-6">
                    <textarea id="desc" class="form-control" rows="5" name="desc">{{$data->desc}}</textarea>

                    <small style="color: #e3342f;"> توضیحات کانال شما فقط در وبسایت ما تغییر خواهد کرد! </small>
                </div>
            </div>

            <hr>
            <div class="form-group row mb-0">
                <div class="col-md-6 offset-md-4">
                    <button type="submit" class="btn btn-success">
                      <i class="fas fa-pencil-alt" aria-hidden="true"></i> {{ __('ویرایش') }}
                    </button>
                </div>
            </div>
        </form>
      </div>
    </div>
  </div>

</div>

@endsection
