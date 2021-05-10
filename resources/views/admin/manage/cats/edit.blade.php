@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')
  
  <div class="card">
    <form method="POST" action="{{ route('admin_save_ecat')}}" enctype="multipart/form-data">
            @csrf
            <br>

            <div class="form-group row">
                <label for="title" class="col-md-4 col-form-label text-md-right">{{ __('عنوان:') }}</label>
                <input type="hidden" value="{{$data->id}}" name="id">

                <div class="col-md-6">
                    <input id="title" type="text" value="{{$data->name}}" class="form-control @error('title') is-invalid @enderror" name="title" autocomplete="title">

                    @error('title')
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
                        {{ __('ویرایش') }}
                    </button>
                </div>
            </div>
        </form>
  </div>
</div>
@endsection
