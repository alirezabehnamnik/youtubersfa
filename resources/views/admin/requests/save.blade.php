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
  <div class="card">

    <form method="POST" action="{{ route('admin_approve_request_save')}}" enctype="multipart/form-data">
            @csrf
            <br>

            <div class="form-group row">
                <label for="title" class="col-md-4 col-form-label text-md-right">{{ __('عنوان:') }}</label>

                <div class="col-md-6">
                    <input id="title" type="text" value="{{$data->snippet->title}}" class="form-control @error('title') is-invalid @enderror" name="title" autocomplete="title">

                    @error('title')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="avatar" class="col-md-4 col-form-label text-md-right">{{ __('عکس:') }}</label>

                <div class="col-md-6">
                  <input id="avatar" type="hidden" value="{{$data->snippet->thumbnails->medium->url}}" class="form-control @error('avatar') is-invalid @enderror" name="avatar" autocomplete="avatar">
                    <a href="{{$data->snippet->thumbnails->medium->url}}" target="_blank"> مشاهده </a>
                    @error('avatar')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="subs" class="col-md-4 col-form-label text-md-right">{{ __('دنبال کنندگان:') }}</label>

                <div class="col-md-6">
                    <input id="subs" type="text" value="{{$data->statistics->subscriberCount}}" class="form-control @error('subs') is-invalid @enderror" name="subs" autocomplete="subs">

                    @error('subs')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="views" class="col-md-4 col-form-label text-md-right">{{ __('بازدید ها:') }}</label>

                <div class="col-md-6">
                    <input id="views" type="text" value="{{$data->statistics->viewCount}}" class="form-control @error('views') is-invalid @enderror" name="views" autocomplete="views">

                    @error('views')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="desc" class="col-md-4 col-form-label text-md-right">{{ __('توضیحات:') }}</label>

                <div class="col-md-6">
                    <input id="desc" type="text" value="{{$data->snippet->description}}" class="form-control @error('desc') is-invalid @enderror" name="desc" autocomplete="desc">

                    @error('desc')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="url" class="col-md-4 col-form-label text-md-right">{{ __('لینک:') }}</label>

                <div class="col-md-6">
                    <input id="url" type="text" value="{{$data->id}}" class="form-control @error('url') is-invalid @enderror" name="url" autocomplete="url">

                    @error('url')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-check-inline">
              <label class="form-check-label">
                <input id="is_top" name="is_top" type="checkbox" class="form-check-input" value="1"> <i class="fas fa-crown" aria-hidden="true"></i> پرطرفدار است؟
              </label>
              <label class="form-check-label">
                <input id="is_vip" name="is_vip" type="checkbox" class="form-check-input" value="1"> <i class="fas fa-star" aria-hidden="true"></i> ویژه است؟
              </label>
            </div>


            <hr>
            <br>
            <div class="form-group row mb-0">
                <div class="col-md-12 text-center">
                    <button type="submit" class="btn btn-md btn-success">
                        {{ __('افزودن') }}
                    </button>
                </div>
            </div>
        </form>
  </div>
</div>
@endsection
