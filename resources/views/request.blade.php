@extends('layouts.app')

@section('assets')
    <style media="screen">
      .footer {
        display: none;
      }
    </style>
@endsection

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

  <form method="POST" action="{{ route('request_save')}}" enctype="multipart/form-data">
    @csrf
    <br>
    <div class="form-group row c-form">
        <label for="url">{{ __('لینک کانال:') }}</label>
        <div class="col-md-6">
            <input id="url" type="text" class="form-control @error('url') is-invalid @enderror" name="url" autocomplete="url">
            <small>
              شما باید فقط آی دی کانال را در این قسمت وارد کنید.
              <br>
              مثال:
              https://www.youtube.com/channel/<ga style="color:red;">UCK8sQmJBp8GCxrOtXWBpyEA</ga>
              <br>
              آی دی کانال شما , قسمت قرمز رنگ می باشد.
            </small>

            @error('url')
                <span class="invalid-feedback" role="alert">
                    <strong>{{ $message }}</strong>
                </span>
            @enderror
        </div>
    </div>

    <hr>
    <br>
    <div class="form-group row mb-0">
        <div class="col-md-12 text-center">
            <button type="submit" class="btn btn-md btn-success">
                {{ __('ثبت') }}
            </button>
        </div>
    </div>
  </form>
</div>
@endsection
