@extends('layouts.app')

@section('content')

<div class="container" style="color: #FFF;">

  @include('layouts.alert')

  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="fas fa-unlock-alt login-icon" aria-hidden="true"></i>
          <br>
          <br>
          <span class="login-text"> تغییر رمزعبور </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('changepw_save') }}">
              @csrf

              <div class="form-group row">
                  <label for="password" class="col-md-4 col-form-label text-md-right">{{ __('رمزعبور جدید') }}</label>

                  <div class="col-md-6">
                      <input id="password" type="password" class="form-control @error('password') is-invalid @enderror" name="password" required autocomplete="new-password">

                      @error('password')
                          <span class="invalid-feedback" role="alert">
                              <strong>{{ $message }}</strong>
                          </span>
                      @enderror
                  </div>
              </div>

              <div class="form-group row">
                  <label for="password-confirm" class="col-md-4 col-form-label text-md-right">{{ __('تکرار رمزعبور جدید') }}</label>

                  <div class="col-md-6">
                      <input id="password-confirm" type="password" class="form-control" name="password_confirmation" required autocomplete="new-password">
                  </div>
              </div>

              <hr>
              <div class="form-group row mb-0">
                  <div class="col-md-6 offset-md-4">
                      <button type="submit" class="btn btn-success">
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
