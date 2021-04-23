@extends('layouts.app')

@section('pageTitle', 'ثبت کانال')

@section('assets')
    <style media="screen">
      .footer {
        display: none;
      }
    </style>
@endsection

@section('content')
<div class="container">
  <div class="col-md-12">
    <div class="alert alert-info">
        <i class="fas fa-exclamation-circle" aria-hidden="true"></i>  کانال هایی که محتوای آنها مطابق قوانین جمهوری اسلامی ایران نباشد , تایید نخواهند شد.
    </div>
  </div>
  <br>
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
  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="fas fa-plus login-icon" aria-hidden="true"></i>
          <br>
          <br>
          <span class="login-text"> ثبت کانال </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('request_save')}}" enctype="multipart/form-data">
            @csrf
            <br>
            <div class="form-group row c-form">
                <label class="col-md-2 col-form-label text-md-right" for="url">{{ __('آی دی کانال:') }}</label>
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

            <div class="form-group row">
                <label for="category_id" class="col-md-2 col-form-label text-md-right">{{ __('دسته بندی:') }} </label>

                <div class="col-md-6">

                  <select class="form-control @error('category_id') is-invalid @enderror" id="category_id" name="category_id">
                    <option>---  انتخاب کنید ---</option>
                    @foreach ($categories as $c)
                    <option value="{{$c->id}}">{{$c->name}}</option>
                    @endforeach
                  </select>

                  <small> دسته بندی پیشنهادی را انتخاب کنید </small>

                    @error('category_id')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="tags" class="col-md-2 col-form-label text-md-right">{{ __('تگ ها:') }} </label>

                <div class="col-md-6">

                  <select class="form-control @error('tags') is-invalid @enderror" id="tags" name="tags[]">
                  </select>

                  <small> تگ های پیشنهادی را انتخاب کنید (ابتدا دسته بندی را انتخاب کنید) </small>

                    @error('tags')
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
      </div>
    </div>
  </div>

</div>
@endsection
