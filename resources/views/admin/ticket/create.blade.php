@extends('layouts.admin')

@section('pageTitle', 'ایجاد تیکت جدید')

@section('content')
<div class="container">

  @include('layouts.alert')

  <div class="row">
    <div class="col-12">
      <div class="card ticket-box">
        <div class="ticket-header">
          <i class="fas fa-plus" aria-hidden="true"></i> ایجاد تیکت پشتیبانی جدید
        </div>
        <div class="card-body">
          <form method="POST" action="{{ route('admin_ticket_new_save') }}" enctype="multipart/form-data">
            @csrf

            <div class="form-group row">
                <label for="user_id" class="col-md-4 col-form-label text-md-right"> کاربر <span class="required">*</span> </label>

                <div class="col-md-7">

                  <select id="select2" class="form-control @error('user_id') is-invalid @enderror" name="user_id">
                    <option value=""> انتخاب کنید </option>
                    @foreach ($users as $d)
                      <option value="{{$d->id}}"> {{$d->username}} ({{$d->name}}) </option>
                    @endforeach
                  </select>

                    @error('department')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="department" class="col-md-4 col-form-label text-md-right">{{ __('واحد پشتیبانی:') }} <span class="required">*</span> </label>

                <div class="col-md-7">

                  <select class="form-control @error('department') is-invalid @enderror" name="department">
                    <option value=""> انتخاب کنید </option>
                    @foreach ($departments as $d)
                      <option value="{{$d->id}}"> {{$d->name}} </option>
                    @endforeach
                  </select>

                    @error('department')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>


            <div class="form-group row">
                <label for="title" class="col-md-4 col-form-label text-md-right">{{ __('عنوان:') }} <span class="required">*</span> </label>

                <div class="col-md-7">
                    <input id="title" type="text" class="form-control @error('title') is-invalid @enderror" name="title" value="{{ old('title') }}" autocomplete="title">

                    @error('title')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="question" class="col-md-4 col-form-label text-md-right">{{ __('توضیحات:') }} <span class="required">*</span> </label>

                <div class="col-md-7">
                    <textarea name="question" id="editor" class="form-control @error('question') is-invalid @enderror" aria-label="With textarea" rows="5"> {{ old('question') }} </textarea>

                    @error('question')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>

            <div class="form-group row">
                <label for="attachment" class="col-md-4 col-form-label text-md-right">{{ __('تصویر پیوست:') }} </label>

                <div class="col-md-7">
                    <input id="attachment" type="file" class="form-control @error('attachment') is-invalid @enderror" name="attachment[]" multiple>
                    <small> درصورت نیاز مدارک خود را برای ما ارسال کنید </small>
                    <br>
                    <small> حداکثر حجم مجاز 2MB می باشد </small>
                    <br>
                    <small> فرمت های مجاز: png,jpeg,jpg,zip,rar </small>
                    @error('attachment')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                    @enderror
                </div>
            </div>



            <br>
            <div class="form-group row mb-0">
                <div class="col-md-12 text-center">
                    <button type="submit" class="btn btn-md btn-primary">
                        {{ __('ایجاد تیکت') }}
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
