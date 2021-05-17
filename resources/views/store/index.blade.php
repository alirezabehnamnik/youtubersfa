@extends('layouts.app')

@section('pageTitle', 'فروشگاه')

@section('content')

<div class="container">

  @include('layouts.alert')

  <div class="row">
    @foreach ($data as $v)
      <div class="col-12 col-md-4">
          <div class="box-dark">
            <div class="st-image {{$v->title}}">
              <i class="fas fa-gem" aria-hidden="true"></i>
            </div>
            <div class="st-text">
              <div class="st-name">
                  {{$v->name}}
              </div>
              <hr>
              <div class="st-desc">
                @include('store.description')
              </div>
              <div class="st-stats">
                <span data-toggle="tooltip" data-placement="top" title="قیمت یک ماهه" class="st-stat"><i aria-hidden="true" class="fas fa-dollar-sign st-icon"> </i>
                  {{number_format($v->price)}} تومان
                </span>
                <span data-toggle="tooltip" data-placement="top" title="قیمت سه ماهه" class="st-stat"><i aria-hidden="true" class="fas fa-dollar-sign st-icon"> </i>
                  {{number_format($v->price3)}} تومان
                </span>
              </div>
            </div>
            <div class="st-link text-center">
              <a href="{{route('store_purchase', ['id' => $v->id])}}">
                <button type="button" class="btn btn-md btn-warning btn-custom-shop" name="button"> <i class="fas fa-money-bill-wave" aria-hidden="true"></i> پرداخت </button>
              </a>
            </div>
          </div>
      </div>
    @endforeach
  </div>
</div>

@endsection
