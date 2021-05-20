@extends('layouts.app')

@section('pageTitle', 'آپلود')

@section('content')

<div class="container" style="color: #FFF;">

  <div class="col-md-12">
    <div class="alert alert-danger">
        <i class="fas fa-exclamation-circle" aria-hidden="true"></i>  **********************ای پی آی موقتا غیر فعال است*************************
    </div>
  </div>

  @include('layouts.alert')

  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="fas fa-cloud-upload-alt login-icon" aria-hidden="true" style="padding: 32px 25px;"></i>
          <br>
          <br>
          <span class="login-text"> آپلود ویدئو </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('save_upload') }}" enctype="multipart/form-data">
              @csrf

              <div class="form-group row">
                  <label for="title" class="col-md-2 col-form-label text-md-right">{{ __(' عنوان ') }}</label>

                  <div class="col-md-9">
                    <input type="text" name="title" id="title" class="form-control @error('title') is-invalid @enderror">

                    @error('title')
                      <span class="invalid-feedback" role="alert">
                          <strong>{{ $message }}</strong>
                      </span>
                    @enderror
                  </div>
              </div>

              <div class="form-group row">
                  <label for="title" class="col-md-2 col-form-label text-md-right">{{ __(' توضیحات ') }}</label>

                  <div class="col-md-9">
                    <textarea name="description" id="title" class="form-control @error('description') is-invalid @enderror" placeholder="..." rows="5"> </textarea>

                    @error('description')
                      <span class="invalid-feedback" role="alert">
                          <strong>{{ $message }}</strong>
                      </span>
                    @enderror
                  </div>
              </div>

              <div class="form-group row">
                  <label for="title" class="col-md-2 col-form-label text-md-right">{{ __(' فایل ') }}</label>

                  <div class="col-md-6">
                    <input type="file" class="@error('video') is-invalid @enderror" name="video" id="title">

                    @error('video')
                      <span class="invalid-feedback" role="alert">
                          <strong>{{ $message }}</strong>
                      </span>
                    @enderror
                  </div>
              </div>


              <hr>
              <div class="form-group row mb-0">
                  <div class="col-md-12 text-center">
                      <button type="submit" class="btn btn-primary login-button">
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
