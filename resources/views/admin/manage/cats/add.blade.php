@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

  <div class="row justify-content-center">
      <div class="col-md-10">
          <div class="login">
              <div class="login-header">
                <i class="fas fa-stream login-icon" aria-hidden="true"></i>
                <br>
                <br>
                <span class="login-text"> افزودن دسته بندی </span>
                <hr>
              </div>
              <div class="login-body">
                <form method="POST" action="{{ route('admin_save_acat')}}" enctype="multipart/form-data">
                        @csrf
                        <br>

                        <div class="form-group row">
                            <label for="name" class="col-md-4 col-form-label text-md-right">{{ __('عنوان:') }}</label>

                            <div class="col-md-6">
                                <input id="name" type="text" class="form-control @error('name') is-invalid @enderror" name="name" autocomplete="name">
                            </div>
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
      </div>
  </div>

</div>
@endsection
