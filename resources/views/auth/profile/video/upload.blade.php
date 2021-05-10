@extends('layouts.app')

@section('pageTitle', 'آپلود')

@section('content')

<div class="container" style="color: #FFF;">

  @include('layouts.alert')

  <div class="row">
    <div class="col-12">
      <div class="profile-form">
        <form method="POST" action="{{ route('save_upload') }}" enctype="multipart/form-data">
            @csrf

            <div class="form-group row">
                <label for="title" class="col-md-2 col-form-label text-md-right">{{ __(' عنوان/title ') }}</label>

                <div class="col-md-6">
                  <input type="text" name="title" id="title" class="form-control @error('title') is-invalid @enderror">

                  @error('title')
                    <span class="invalid-feedback" role="alert">
                        <strong>{{ $message }}</strong>
                    </span>
                  @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="title" class="col-md-2 col-form-label text-md-right">{{ __(' توضیحات/description ') }}</label>

                <div class="col-md-6">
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
                <div class="col-md-6 offset-md-4">
                    <button type="submit" class="btn btn-success">
                      <i class="fas fa-pencil-alt" aria-hidden="true"></i> {{ __('Upload') }}
                    </button>
                </div>
            </div>
        </form>
      </div>
    </div>
  </div>

</div>

@endsection
