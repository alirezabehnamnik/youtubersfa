@extends('layouts.admin')

@section('content')
<div class="container">

  @include('layouts.alert')

  <div class="row justify-content-center">
      <div class="col-md-10">
          <div class="login">
              <div class="login-header">
                <i class="fab fa-youtube login-icon" aria-hidden="true"></i>
                <br>
                <br>
                <span class="login-text"> ذخیره کانال </span>
                <hr>
              </div>
              <div class="login-body">
                <form method="POST" action="{{ route('admin_approve_request_save')}}" enctype="multipart/form-data">
                        @csrf
                        <br>

                        <div class="form-group row">
                            <label for="title" class="col-md-4 col-form-label text-md-right">{{ __('عنوان:') }}</label>

                            <div class="col-md-6">
                                <input id="title" type="text" value="{{$data->snippet->title}}" class="form-control @error('title') is-invalid @enderror" name="title" autocomplete="title">

                                @error('title')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="avatar" class="col-md-4 col-form-label text-md-right">{{ __('عکس:') }}</label>

                            <div class="col-md-6">
                              <input id="avatar" type="hidden" value="{{$data->snippet->thumbnails->medium->url}}" class="form-control @error('avatar') is-invalid @enderror" name="avatar" autocomplete="avatar">
                                <a href="{{$data->snippet->thumbnails->medium->url}}" target="_blank">
                                  <img src="{{$data->snippet->thumbnails->medium->url}}" width="128">
                                </a>
                                @error('avatar')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="subs" class="col-md-4 col-form-label text-md-right">{{ __('دنبال کنندگان:') }}</label>

                            <div class="col-md-6">
                                <input id="subs" type="text" value="{{$data->statistics->hiddenSubscriberCount ? '0' : $data->statistics->subscriberCount}}" class="form-control @error('subs') is-invalid @enderror" name="subs" autocomplete="subs">

                                @error('subs')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="views" class="col-md-4 col-form-label text-md-right">{{ __('بازدید ها:') }}</label>

                            <div class="col-md-6">
                                <input id="views" type="text" value="{{$data->statistics->viewCount}}" class="form-control @error('views') is-invalid @enderror" name="views" autocomplete="views">

                                @error('views')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="desc" class="col-md-4 col-form-label text-md-right">{{ __('توضیحات:') }}</label>

                            <div class="col-md-6">
                                <input id="desc" type="text" value="{{!empty($data->snippet->description) ? $data->snippet->description : 'اطلاعاتی وارد نشده است!'}}" class="form-control @error('desc') is-invalid @enderror" name="desc" autocomplete="desc">

                                @error('desc')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="url" class="col-md-4 col-form-label text-md-right">{{ __('لینک:') }}</label>

                            <div class="col-md-6">
                                <input id="url" type="text" value="{{$data->id}}" class="form-control @error('url') is-invalid @enderror" name="url" autocomplete="url">

                                @error('url')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>
                        <hr>
                        @if ($fetch->category_id)
                          <div class="row">
                            <div class="col-md-4">
                              <span> دسته بندی پیشنهادی </span>
                            </div>
                            <div class="col-md-7">
                              <span> {{$fetch->cat->name}} </span>
                            </div>
                          </div>
                        @endif
                        <hr>
                        <div class="form-group row">
                            <label for="category_id" class="col-md-4 col-form-label text-md-right">{{ __('دسته بندی:') }} </label>

                            <div class="col-md-7">

                              <select class="form-control @error('category_id') is-invalid @enderror" id="category_id" name="category_id">
                                <option>---  انتخاب کنید ---</option>
                                @foreach ($categories as $c)
                                <option value="{{$c->id}}">{{$c->name}}</option>
                                @endforeach
                              </select>

                                @error('category_id')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="games" class="col-md-4 col-form-label text-md-right">{{ __('بازی ها:') }} </label>

                            <div class="col-md-7">
                              @foreach ($games as $g)
                                <div class="form-check">
                                  <input class="form-check-input" name="games[]" type="checkbox" id="defaultCheck{{$g->id}}" value="{{$g->id}}">
                                  <label class="form-check-label" for="defaultCheck{{$g->id}}">{{$g->name}}</label>
                                </div>
                              @endforeach
                              
                              @error('games')
                                  <span class="invalid-feedback" role="alert">
                                      <strong>{{ $message }}</strong>
                                  </span>
                              @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="region" class="col-md-4 col-form-label text-md-right">{{ __('ریجن:') }} </label>
                            <div class="col-md-7">
                              <select class="form-control @error('region') is-invalid @enderror" name="region">
                                <option value="fa"> Fa </option>
                                <option value="en"> En </option>
                              </select>
                              @error('region')
                                  <span class="invalid-feedback" role="alert">
                                      <strong>{{ $message }}</strong>
                                  </span>
                              @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="twitch" class="col-md-4 col-form-label text-md-right"> Twitch </label>

                            <div class="col-md-6">
                                <input id="twitch" type="text" class="form-control @error('twitch') is-invalid @enderror" name="twitch" autocomplete="twitch">

                                @error('twitch')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="aparat" class="col-md-4 col-form-label text-md-right"> Aparat </label>

                            <div class="col-md-6">
                                <input id="aparat" type="text" class="form-control @error('aparat') is-invalid @enderror" name="aparat" autocomplete="aparat">

                                @error('aparat')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="instagram" class="col-md-4 col-form-label text-md-right"> Instagram </label>

                            <div class="col-md-6">
                                <input id="instagram" type="text" class="form-control @error('instagram') is-invalid @enderror" name="instagram" autocomplete="instagram">

                                @error('instagram')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-group row">
                            <label for="twitter" class="col-md-4 col-form-label text-md-right"> Twitter </label>

                            <div class="col-md-6">
                                <input id="twitter" type="text" class="form-control @error('twitter') is-invalid @enderror" name="twitter" autocomplete="twitter">

                                @error('twitter')
                                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                                @enderror
                            </div>
                        </div>

                        <div class="form-check-inline">
                          <label class="form-check-label">
                            <input id="is_top" name="is_top" type="checkbox" class="form-check-input" value="1"> <i class="fas fa-crown" aria-hidden="true"></i> پرطرفدار است؟
                          </label>
                          <label class="form-check-label">
                            <input id="is_vip" name="is_vip" type="checkbox" class="form-check-input" value="1"> <i class="fas fa-star" aria-hidden="true"></i> ویژه است؟
                          </label>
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
