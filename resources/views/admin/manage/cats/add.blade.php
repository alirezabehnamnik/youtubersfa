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
  @if(session()->has('error'))
    <div class="col-md-12">
      <div class="alert alert-danger">
          <i class="fas fa-exclamation-circle" aria-hidden="true"></i> {{ session()->get('error') }}
      </div>
    </div>
    <br>
  @endif
  <div class="card">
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
                        {{ __('ویرایش') }}
                    </button>
                </div>
            </div>
        </form>
  </div>
</div>
@endsection
