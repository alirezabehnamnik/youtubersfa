@extends('layouts.app')

@section('pageTitle', 'فروشگاه')

@section('content')

<div class="container">

  @include('layouts.alert')

  <div class="row justify-content-center">
    <div class="col-md-8">
      <div class="login">
        <div class="login-header">
          <i class="far fa-gem login-icon" aria-hidden="true"></i>
          <br>
          <br>
          <span class="login-text">
             خرید سرویس اکانت <span class="vip-color {{$data->title}}"> {{$data->name}} </span>
          </span>
          <hr>
        </div>
        <div class="login-body">
          <form method="POST" action="{{ route('store_pay')}}" enctype="multipart/form-data">
            @csrf
            <input type="hidden" name="vip_id" value="{{$data->id}}">
            <br>

            <div class="form-group row">
                <label for="month" class="col-md-2 col-form-label text-md-right">{{ __('دوره پرداخت') }}</label>

                <div class="col-md-9">
                  <select class="form-control @error('month') is-invalid @enderror" id="month" name="month">
                    <option value="1"> یک ماهه - {{number_format($data->price)}} تومان </option>
                    <option value="3"> سه ماهه - {{number_format($data->price3)}} تومان </option>
                  </select>
                </div>
            </div>

            <div class="form-group row">
                <label for="desc" class="col-md-2 col-form-label text-md-right">{{ __('توضیحات') }}</label>

                <div class="col-md-9">
                    <textarea id="desc" class="form-control" rows="5" name="desc" placeholder="...">  </textarea>
                </div>
            </div>


            <hr>
            <br>
            <div class="form-group row mb-0">
                <div class="col-md-12 text-center">
                    <button type="submit" class="btn btn-md btn-success">
                        <i class="fas fa-shopping-cart" aria-hidden="true"></i> {{ __('پرداخت') }}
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
