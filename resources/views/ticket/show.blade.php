@extends('layouts.app')

@section('pageTitle', 'مشاهده تیکت')

@section('content')
<div class="container-fluid">

  @include('layouts.alert')

  <div class="row">
    <div class="col-md-9">
      <div class="row">
        <div class="col-12">
          <div class="card ticket-box border-{{$data->admin_id ? 'warning' : 'primary'}}" style="border-left: 3px solid">
            <div class="card-body">
              @if ($data->admin_id)
              <span data-toggle="tooltip" data-placement="top" title="مدیریت">
                <span class="ticket-avatar bg-warning" style="color: rgba(0,0,0,0.8);"> {{mb_substr($data->Admin->username  , 0, 1)}} </span> {{$data->Admin->username}}
              </span>
              @elseif ($data->user_id)
              <span data-toggle="tooltip" data-placement="top" title="کاربر">
                <span class="ticket-avatar bg-primary"> {{mb_substr($data->User->username  , 0, 1)}} </span> {{$data->User->username}}
              </span>
              @endif
              <span style="float:left;direction: ltr;color:#ffffff4d;"> {{jdate($data->created_at)->format('m/d H:m:s')}} </span>
              <hr>
              <br>
              <p class="card-text">
                {!! $data->question !!}
              </p>
              @if ($data->attachments)
              <br>
              <hr>
              <i class="fas fa-paperclip" aria-hidden="true"></i>
                فایل پیوست:
                  @foreach ($data->attachments as $v => $k)
                    <a href="/images/attachments/{{$k}}" target="_blank">
                      <i class="fas fa-file-image" aria-hidden="true"></i> فایل پیوست {{$v+1}}
                    </a>
                    &nbsp;
                  @endforeach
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
              <div class="card ticket-box border-{{$v->admin_id ? 'warning' : 'primary'}}" style="border-left: 3px solid">
                <div class="card-body">
                  <span data-toggle="tooltip" data-placement="top" title="{{$v->admin_id ? 'مدیریت' : 'کاربر'}}">
                    @if ($v->admin_id)
                      <span class="ticket-avatar bg-warning" style="color: rgba(0,0,0,0.8);"> {{mb_substr($data->Admin->username  , 0, 1)}} </span> {{$data->Admin->username}}
                    @else
                      <span class="ticket-avatar bg-primary"> {{mb_substr($data->User->username  , 0, 1)}} </span> {{$data->User->username}}
                    @endif
                  </span>
                  <span style="float:left;direction: ltr;color:#ffffff4d;"> {{jdate($v->created_at)->format('m/d')}} {{$v->created_at->format('H:i:s')}} </span>
                  <hr>
                  <br>
                  <p class="card-text">
                    {!! $v->message !!}
                  </p>
                  @if ($v->attachments)
                  <br>
                  <hr>
                  <i class="fas fa-paperclip" aria-hidden="true"></i>
                  فایل پیوست:
                    @foreach ($v->attachments as $b => $k)
                      <a href="/images/attachments/{{$k}}" target="_blank">
                        <i class="fas fa-file-image" aria-hidden="true"></i> فایل پیوست {{$b+1}}
                      </a>
                      &nbsp;
                    @endforeach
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
    <div class="col-md-3">
      <div class="card ticket-box">
        <div class="ticket-header">
          <i class="fas fa-info" aria-hidden="true"></i> &nbsp; اطلاعات تیکت
        </div>
        <div class="card-body">
          <div class="ticket-row">
            <i class="fas fa-comment-alt" aria-hidden="true"></i>
            موضوع تیکت:
            <span class="float-left">
              {{$data->title}}
            </span>
          </div>
          <hr>
          <div class="ticket-row">
            <i class="fas fa-user-circle" aria-hidden="true"></i>
            فرستنده:
            <span class="float-left">
              @if ($data->admin_id)
                {{$data->Admin->username }} <span class="ticket-avatar float bg-warning" style="color: rgba(0,0,0,0.8 )"> {{mb_substr($data->Admin->username  , 0, 1)}} </span>
              @elseif ($data->user_id)
                {{$data->User->username }} <span class="ticket-avatar float bg-primary"> {{mb_substr($data->User->username  , 0, 1)}} </span>
              @endif
            </span>
          </div>
          <hr>
          <div class="ticket-row">
            <i class="far fa-calendar-alt" aria-hidden="true"></i>
            تاریخ ایجاد:
            <span class="float-left">
              {{jdate($data->created_at)->format('Y/m/d')}}
            </span>
          </div>
          <hr>
          <div class="ticket-row">
            <i class="far fa-check-circle" aria-hidden="true"></i>
            وضعیت تیکت:
            <span class="float-left">
              @if ($data->status == 1)
                <span class="ticket-status pending"> درانتظار پاسخ </span>
              @elseif ($data->status == 2)
                <span class="ticket-status admin-answer"> پاسخ پشتیبانی </span>
              @elseif ($data->status == 3)
                <span class="ticket-status user-answer"> پاسخ کاربر </span>
              @elseif ($data->status == 4)
                <span class="ticket-status ended"> پایان یافته </span>
              @elseif ($data->status == 5)
                <span class="ticket-status closed "> بسته شده </span>
              @endif
            </span>
          </div>
          <hr>
          <div class="ticket-row">
            <i class="far fa-building" aria-hidden="true"></i>
            واحد پشتیبانی:
            <span class="float-left">
              {{$data->Department->name}}
            </span>
          </div>
          @if ($data->status != 5 && $data->status != 4)
          <hr>
          <div class="ticket-row text-center">
            <a href="#accordion">
              <button data-toggle="collapse" data-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" class="btn btn-md btn-primary">
                ارسال پاسخ
              </button>
            </a>
            <a href="{{route('ticket_close', ['id' => $data->id])}}" class="btn btn-md btn-danger">
                بستن تیکت
            </a>
          </div>
          @endif
        </div>

      </div>
    </div>
  </div>


</div>
@endsection
