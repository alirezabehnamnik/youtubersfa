@extends('layouts.profile')

@section('content')

<div class="container" style="color: #FFF;">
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
  @if(session()->has('warning'))
    <div class="col-md-12">
      <div class="alert alert-info">
          <i class="fas fa-exclamation-circle" aria-hidden="true"></i> {!! session()->get('warning') !!}
      </div>
    </div>
    <br>
  @endif

  <div class="row">
    <div class="col-12">
      <h4> <span> ویرایش اطلاعات کانال</span> </h4>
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
