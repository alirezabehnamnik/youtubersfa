@extends('layouts.app')

@section('pageTitle', 'تنظیمات کاربری')

@section('content')

<div class="container" style="color: #FFF;">

  @include('layouts.alert')

  @if (Auth::user()->vip_date)
    <div class="row">
      <div class="col-12 info-bar">
        <div class="icon">
          <i class="fas fa-crown" aria-hidden="true"></i>
        </div>
        <div class="text">
           سطح حساب کابری شما
           <span class="vip-name {{Auth::user()->Vip->title}}" style="list-style:none;"> {{Auth::user()->Vip->name}} </span>
           می باشد و تا تاریخ
           {{jdate(Auth::user()->vip_date)->format('Y/m/d')}} ({{ jdate(Auth::user()->vip_date)->toCarbon()->DiffInDays(jdate()->now()->toCarbon())+1 }} روز)
           اعتبار دارد.
         </div>
      </div>
    </div>
  @endif

  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="fas fa-user-edit login-icon" aria-hidden="true" style="padding: 32px 25px;"></i>
          <br>
          <br>
          <span class="login-text"> ویرایش اطلاعات کاربری </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('register') }}">
              @csrf

              <div class="form-group row">
                  <label for="name" class="col-md-2 col-form-label text-md-right">{{ __('نام') }}</label>

                  <div class="col-md-6">
                      <input id="name" value="{{Auth::user()->name}}" type="text" class="form-control @error('name') is-invalid @enderror" name="name" required autocomplete="name" autofocus>

                      @error('name')
                          <span class="invalid-feedback" role="alert">
                              <strong>{{ $message }}</strong>
                          </span>
                      @enderror
                  </div>
              </div>

              <div class="form-group row">
                  <label for="username" class="col-md-2 col-form-label text-md-right">{{ __('نام کاربری') }}</label>

                  <div class="col-md-6">
                      <input id="username" value="{{Auth::user()->username}}" type="text" class="form-control @error('username') is-invalid @enderror" name="username" required autocomplete="email">

                      @error('email')
                          <span class="invalid-feedback" role="alert">
                              <strong>{{ $message }}</strong>
                          </span>
                      @enderror
                  </div>
              </div>

              <div class="form-group row">
                  <label for="email" class="col-md-2 col-form-label text-md-right">{{ __('ایمیل') }}</label>

                  <div class="col-md-6">
                      <input id="email" value="{{Auth::user()->email}}" type="email" class="form-control @error('email') is-invalid @enderror" name="email" required autocomplete="email" disabled>

                      @error('email')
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
                      @if (Auth::user()->access_token)
                        <a href="{{route('auth')}}" class="btn btn-md btn-warning login-button"> <i class="fab fa-google" aria-hidden="true"></i> اتصال مجدد به حساب گوگل </a>
                        <a href="{{route('desync')}}" class="btn btn-md btn-danger login-button"> <i class="fab fa-google" aria-hidden="true"></i> قطع ارتباط با حساب گوگل </a>
                      @endif
                  </div>
              </div>
          </form>
        </div>
      </div>
    </div>
  </div>

  <hr>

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
                  <div class="col-md-12 text-center">
                      <button type="submit" class="btn btn-primary login-button">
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
