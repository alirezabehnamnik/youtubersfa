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
    <form method="POST" action="{{ route('admin_save_etag')}}" enctype="multipart/form-data">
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

            <div class="form-group row">
                <label for="category_id" class="col-md-4 col-form-label text-md-right">{{ __('دسته بندی:') }} </label>

                <div class="col-md-7">

                  <select class="form-control @error('category_id') is-invalid @enderror" id="category_id" name="category_id">
                    <option>---  انتخاب کنید ---</option>
                    @foreach ($categories as $v)
                    <option value="{{$v->id}}" {{$v->id == $data->id ? 'selected' : ''}}>{{$v->name}}</option>
                    @endforeach
                  </select>

                    @error('category_id')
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
