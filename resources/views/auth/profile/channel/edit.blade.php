@extends('layouts.app')

@section('pageTitle', 'مدیریت کانال')

@section('content')

<div class="container" style="color: #FFF;">

  @include('layouts.alert')

  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="fas fa-cog login-icon" aria-hidden="true" style="padding: 30px;"></i>
          <br>
          <br>
          <span class="login-text"> مدیریت کانال </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('yt_save_channel') }}">
              @csrf

              <div class="form-group row">
                  <label for="title" class="col-md-2 col-form-label text-md-right">{{ __('نام کانال') }}</label>

                  <div class="col-md-8">
                    <input value="{{$data->title}}" type="text" class="form-control" disabled>
                  </div>
              </div>

              <div class="form-group row">
                  <label for="desc" class="col-md-2 col-form-label text-md-right">{{ __('توضیحات') }}</label>

                  <div class="col-md-8">
                      <textarea id="desc" class="form-control" rows="5" name="desc">{{$data->desc}}</textarea>

                      <small style="color: #e3342f;"> توضیحات کانال شما فقط در وبسایت ما تغییر خواهد کرد! </small>
                  </div>
              </div>


              <div class="form-group row">
                  <label for="games" class="col-md-2 col-form-label text-md-right">{{ __('بازی ها:') }} </label>

                  <div class="col-md-8">
                      @foreach ($games as $g)
                        <div class="form-check">
                          <input class="form-check-input" name="games[]" type="checkbox" id="defaultCheck{{$g->id}}" value="{{$g->id}}"
                          @if ($data->games)
                          {{$g->hasGame($g->id) ? 'checked' : ''}}
                          @endif
                          >
                          <label class="form-check-label" for="defaultCheck{{$g->id}}">{{$g->name}}</label>
                        </div>
                      @endforeach

                      @error('games')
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
                        <i class="fas fa-pencil-alt" aria-hidden="true"></i> {{ __('ویرایش') }}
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
