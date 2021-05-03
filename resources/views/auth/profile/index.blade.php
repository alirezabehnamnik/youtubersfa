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
      <h4> <span> ویرایش اطلاعات کاربری </span> </h4>
      <hr>
      <div class="profile-form">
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
                <div class="col-md-6 offset-md-4">
                    <button type="submit" class="btn btn-success">
                      <i class="fas fa-pencil-alt" aria-hidden="true"></i> {{ __('ویرایش') }}
                    </button>
                    @if (Auth::user()->access_token)
                      <a href="{{route('auth')}}" class="btn btn-md btn-primary"> <i class="fab fa-google" aria-hidden="true"></i> اتصال مجدد به حساب گوگل </a>
                    @endif
                </div>
            </div>
        </form>
      </div>
    </div>
  </div>

</div>

@endsection
