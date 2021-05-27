@extends('layouts.app')

@section('pageTitle', 'مشاهده تیکت')

@section('content')
<div class="container">

  @include('layouts.alert')

  <div class="row">
    <div class="col-12">
      <h5>موضوع: {{$data->title}} </h5>
      <hr>
      <div class="card ticket-box">
        <div class="ticket-header">
          <span class="ticket-name bg-primary"> <i class="fas fa-user" aria-hidden="true"></i> کاربر {{$data->User->username}} </span>
          <span style="float:left;direction: ltr"> {{jdate($data->created_at)->format('Y/m/d H:m:s')}} </span>
        </div>
        <div class="card-body">
          <h5 class="card-title">  </h5>
          <p class="card-text">
            {!! $data->question !!}
          </p>
          <hr>
          فایل پیوست:
              @if ($data->attachments)
                @foreach ($data->attachments as $v => $k)
                  <a href="/images/attachments/{{$k}}" target="_blank">
                    <i class="fas fa-file-image" aria-hidden="true"></i> فایل پیوست {{$v+1}}
                  </a>
                  &nbsp;
                @endforeach
              @else
                -
              @endif
        </div>
      </div>
    </div>
  </div>
  @if (!$answers->isEmpty())
    <h5> پاسخ ها </h5>
    <hr>
    @foreach ($answers as $v)
      <div class="row">
        <div class="col-12">
          <div class="card ticket-box">
            <div class="ticket-header">
              <span class="ticket-name {{$v->is_admin ? 'bg-warning' : 'bg-primary'}}">
                @if ($v->is_admin == 0)
                  <i class="fas fa-user" aria-hidden="true"></i> کاربر {{$data->User->username}}
                @elseif ($v->is_admin == 1)
                  <i class="fas fa-user-tie" aria-hidden="true"></i> مدیریت
                @endif
              </span>
              <span style="float:left;direction: ltr"> {{jdate($v->created_at)->format('Y/m/d H:m:s')}} </span>
            </div>
            <div class="card-body">
              <h5 class="card-title">  </h5>
              <p class="card-text">
                {!! $v->message !!}
              </p>
              <hr>
              فایل پیوست:
                  @if ($v->attachments)
                    @foreach ($v->attachments as $b => $k)
                      <a href="/images/attachments/{{$k}}" target="_blank">
                        <i class="fas fa-file-image" aria-hidden="true"></i> فایل پیوست {{$b+1}}
                      </a>
                      &nbsp;
                    @endforeach
                  @else
                    -
                  @endif
            </div>
          </div>
        </div>
      </div>
    @endforeach
  @endif

  @if ($data->status != 5 && $data->status != 4)
  <div id="accordion">
    <div class="card ticket-box">
      <div class="ticket-header" id="headingOne">
        <h5 class="mb-0" data-toggle="collapse" data-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style="cursor: pointer;">
          <span class="btn btn-link">
              <i class="fas fa-pencil-alt" aria-hidden="true"></i> پاسخ به تیکت
          </span>
        </h5>
      </div>

      <div id="collapseOne" class="collapse hide" aria-labelledby="headingOne" data-parent="#accordion">
        <div class="card-body">

          <form method="POST" action="{{ route('ticket_save_answer', ['id' => $data->id]) }}" enctype="multipart/form-data">
              @csrf

              <div class="form-group row">
                  <label for="message" class="col-md-2 col-form-label text-md-right">{{ __('پیام:') }} </label>

                  <div class="col-md-10">
                      <textarea name="message" id="editor" class="form-control @error('message') is-invalid @enderror" aria-label="With textarea" rows="5"> {{ old('message') }} </textarea>

                      @error('message')
                          <span class="invalid-feedback" role="alert">
                              <strong>{{ $message }}</strong>
                          </span>
                      @enderror
                  </div>
              </div>

              <div class="form-group row">
                  <label for="attachment" class="col-md-2 col-form-label text-md-right">{{ __('تصویر پیوست:') }} </label>

                  <div class="col-md-10">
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
                          {{ __('ارسال پاسخ') }}
                      </button>
                      <a href="{{route('ticket_close', ['id' => $data->id])}}" class="btn btn-md btn-danger">
                          بستن تیکت
                      </a>
                  </div>
              </div>
          </form>

        </div>
      </div>
    </div>
  </div>
  @endif

</div>
@endsection
